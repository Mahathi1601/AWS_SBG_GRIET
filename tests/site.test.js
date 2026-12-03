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
              "script-src 'none'"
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
        assert.equal((html.match(/id="contact"/g) || []).length, 1);
        assert.deepEqual(
          [...html.matchAll(/role="img" aria-label="(Instagram|Meetup|LinkedIn)"/g)].map((match) => match[1]),
          ['Instagram', 'Meetup', 'LinkedIn']
        );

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
        '/styles/home.css?v=club-home',
        '/images/home-learning-resources.svg',
        '/images/events-bootcamp.jpg',
        '/images/griet-campus.jpg',
        '/images/aws-watermark.svg.png',
      ]) {
        const response = await request(base + path);
        assert.equal(response.status, 200, path);
        await response.arrayBuffer();
      }

      const missing = await request(base + '/missing/');
      assert.equal(missing.status, 404);
      assert.match(await missing.text(), /<footer id="contact"/);
      for (const path of ['/contact', '/contact/']) {
        const legacy = await request(base + path, { redirect: 'manual' });
        assert.equal(legacy.status, 308);
        assert.equal(legacy.headers.get('location'), base + '/#contact');
      }
      const homeHtml = documents.get(base + '/');
      assert.match(homeHtml, /class="home-destinations"/);
      assert.doesNotMatch(homeHtml, /griet-campus\.jpg|<script\b/);
      assert.equal(
        (await request(base + '/src/content/site/main.md')).status,
        404
      );
      assert.equal((await request('/healthz')).status, 200);

      const sitemap = await request(base + '/sitemap.xml');
      const sitemapXml = await sitemap.text();
      assert.equal((sitemapXml.match(/<loc>/g) || []).length, 6);
      assert.doesNotMatch(sitemapXml, /\/contact\//);

      const events = await request(base + '/events/?q=bedrock&topic=genai');
      const eventsHtml = await events.text();
      assert.match(eventsHtml, /value="genai"[^>]*aria-pressed="true"[^>]*>Generative AI/);
      assert.doesNotMatch(eventsHtml, /events-bootcamp\.jpg|>Contact<|Join Club/);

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
