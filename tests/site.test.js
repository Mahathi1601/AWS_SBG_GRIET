import assert from 'node:assert/strict';
import { once } from 'node:events';
import { execPath } from 'node:process';
import { spawn } from 'node:child_process';
import { test } from 'node:test';
import { routes } from '../src/config/routes.js';
import { catalog } from '../src/lib/catalog.js';
import { schemas } from '../src/lib/content/schema.js';

test('registration closes at the cutoff and the event archives at its end', () => {
  const event = {
    id: 'test-event',
    scheduleState: 'scheduled',
    registrationState: 'open',
    closesAt: '2026-11-28T11:00:00+05:30',
    startAt: '2026-11-28T12:00:00+05:30',
    endAt: '2026-11-28T13:00:00+05:30',
  };
  const data = {
    events: [event],
    albums: [],
    people: [],
    resources: [],
    site: {},
  };
  const closes = Date.parse(event.closesAt);

  assert.equal(catalog(data, closes - 1).featured.canRegister, true);
  assert.equal(catalog(data, closes).featured.canRegister, false);
  assert.equal(
    catalog(data, Date.parse(event.startAt)).featured.period,
    'ongoing'
  );

  const archived = catalog(data, Date.parse(event.endAt));
  assert.equal(archived.featured, undefined);
  assert.equal(archived.past[0].id, event.id);

  event.scheduleState = 'cancelled';
  assert.equal(catalog(data, closes - 1).featured, undefined);
});

test('editorial URLs require HTTPS and exclude credentials', () => {
  for (const url of [
    'javascript:alert(1)',
    'http://example.test',
    'https://user@example.test',
  ]) {
    const result = schemas.site.safeParse({
      displayName: 'Test',
      institutionName: 'Test',
      institutionUrl: url,
    });
    assert.equal(result.success, false);
  }
});

for (const base of ['', '/aws_griet']) {
  test(
    `all routes and public assets work under ${base || '/'}`,
    { timeout: 15_000 },
    async (t) => {
      const child = spawn(execPath, ['dist/server.mjs'], {
        env: {
          ...process.env,
          BASE_PATH: base,
          SITE_ORIGIN: 'https://example.test',
          NODE_ENV: 'production',
          PRESENTATION_DEMO: '0',
          HOST: '127.0.0.1',
          PORT: '0',
        },
        stdio: ['ignore', 'pipe', 'inherit'],
      });
      t.after(() => child.kill());

      const [output] = await Promise.race([
        once(child.stdout, 'data'),
        once(child, 'exit').then(([code]) => {
          throw new Error(`Server exited with status ${code}`);
        }),
      ]);

      const port = String(output).match(/localhost:(\d+)/)?.[1];
      assert.ok(port, String(output));

      const request = (path, options) =>
        fetch(`http://127.0.0.1:${port}${path}`, options);
      const documents = new Map();

      for (const route of routes) {
        const response = await request(base + route.path);
        assert.equal(response.status, 200, route.path);
        assert.ok(
          response.headers
            .get('content-security-policy')
            .includes(
              route.key === 'home' ? "script-src 'self'" : "script-src 'none'"
            )
        );

        const html = await response.text();
        documents.set(base + route.path, html);
        assert.equal((html.match(/<h1\b[^>]*>/g) || []).length, 1);
        assert.ok(html.includes(`https://example.test${base}${route.path}`));
        assert.ok(
          html.includes(`href="${base}${route.path}" aria-current="page"`)
        );
        assert.ok(html.includes('href="#main-content"'));

        for (const link of html.matchAll(/href="([^"]+)"/g)) {
          if (link[1].startsWith('/')) {
            assert.ok(link[1].startsWith(base + '/'), link[1]);
          }
        }
      }

      for (const [path, html] of documents) {
        for (const [, link] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
          if (!link.startsWith('/') && !link.startsWith('#')) continue;
          const [destination, fragment] = link.split('#');
          const target = documents.get(destination || path);
          assert.ok(target, `${path} links to an unknown route: ${link}`);
          if (fragment) {
            assert.ok(
              target.includes(`id="${fragment}"`),
              `${path} links to a missing fragment: ${link}`
            );
          }
        }
      }

      for (const [route, portraitCount] of [['about', 4], ['team', 10]]) {
        const html = documents.get(base + '/' + route + '/');
        assert.ok(html.includes(`href="${base}/styles/${route}.css"`));
        assert.equal((html.match(/<main\b/g) || []).length, 1);
        assert.equal((await request(base + '/styles/' + route + '.css')).status, 200);

        const portraits = [...html.matchAll(/<img\b[^>]*src="([^"]+\.jpeg)"/g)];
        assert.equal(portraits.length, portraitCount);
        for (const [, portrait] of portraits) {
          assert.ok(portrait.startsWith(base + '/images/'), portrait);
          const response = await request(portrait);
          assert.equal(response.status, 200, portrait);
          assert.match(response.headers.get('content-type'), /^image\/jpeg/);
          await response.arrayBuffer();
        }
      }

      for (const path of [
        '/styles/tokens.css',
        '/styles/base.css',
        '/styles/presentation.css',
        '/fonts/open-sans-latin-wght-normal.woff2',
        '/effects/hero-shader.js',
        '/images/griet-campus.jpg',
        '/images/aws-watermark.svg.png',
      ]) {
        const response = await request(base + path);
        assert.equal(response.status, 200, path);
        await response.arrayBuffer();
      }

      assert.equal((await request(base + '/missing/')).status, 404);
      assert.equal(
        (await request(base + '/src/content/site/main.md')).status,
        404
      );
      assert.equal((await request('/healthz')).status, 200);

      const sitemap = await request(base + '/sitemap.xml');
      assert.equal((await sitemap.text()).match(/<loc>/g).length, 7);

      const events = await request(base + '/events/');
      const eventsHtml = await events.text();
      assert.match(eventsHtml, /Cloud Verse/);
      assert.match(eventsHtml, /January 20–21/);
      assert.match(eventsHtml, /Hands-on Workshop<br\s*\/?>AWS Amplify and AWS Bedrock<\/p>/);
      assert.match(eventsHtml, /GRIET College/);
      assert.match(eventsHtml, /<a [^>]*href="https:\/\/forms\.gle\/eqs7jerkrYs9kdkC8">Register Now/);
      assert.doesNotMatch(eventsHtml, /Date and time to be announced|schedule-deadline/);
      assert.match(eventsHtml, /cloud-verse\.jpg/);
      assert.doesNotMatch(eventsHtml, /events-filters|Past Events|events-bootcamp\.jpg|>Contact<|Join Club/);

      const search = await request(base + '/events/?q=lambda&topic=serverless');
      assert.match(await search.text(), /No upcoming events match your search/);

      const robots = await request('/robots.txt');
      assert.match(
        await robots.text(),
        new RegExp(`Sitemap: https://example.test${base}/sitemap.xml`)
      );

      const redirect = await request(base + '/events?source=home', {
        redirect: 'manual',
      });
      assert.equal(redirect.status, 308);
      assert.equal(
        redirect.headers.get('location'),
        base + '/events/?source=home'
      );
    }
  );
}
