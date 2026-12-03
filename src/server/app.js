import express from 'express';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { routes } from '../config/routes.js';
import { catalog } from '../lib/catalog.js';
import { Document } from '../components/shell/Document.jsx';
import Home from '../pages/Home.jsx';
import About from '../pages/About.jsx';
import Events from '../pages/Events.jsx';
import Resources from '../pages/Resources.jsx';
import Team from '../pages/Team.jsx';
import Gallery from '../pages/Gallery.jsx';
import Contact from '../pages/Contact.jsx';
import NotFound from '../pages/NotFound.jsx';
import { registerDiscovery, robotsResponse } from './discovery.js';

const pages = {
  home: Home,
  about: About,
  events: Events,
  resources: Resources,
  team: Team,
  gallery: Gallery,
  contact: Contact,
};

const fontDir = dirname(
  fileURLToPath(import.meta.resolve('@fontsource-variable/open-sans'))
);

// Hash of the fixed stylesheet injected by the installed Paper Shaders runtime.
const shaderStyle = 'sha256-bcX2M6hOeEgeI9Ttj3KtXWZuoRsKenyQAlXswSnLakA=';

export function createApp({
  content,
  publicRoot,
  urls,
  clock = Date.now,
  logger = console,
}) {
  const app = express();
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.set({
      'Content-Security-Policy':
        "default-src 'self'; script-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'DENY',
    });
    if (!urls.indexable) {
      res.set('X-Robots-Tag', 'noindex, follow');
    }
    next();
  });

  const router = express.Router({ strict: true, caseSensitive: true });

  app.get('/healthz', (_req, res) => res.type('text').send('ok'));
  if (urls.base) {
    app.get('/robots.txt', robotsResponse(urls));
  }

  router.get('/fonts/open-sans-latin-wght-normal.woff2', (_req, res) =>
    res.sendFile(join(fontDir, 'files', 'open-sans-latin-wght-normal.woff2'), {
      maxAge: '1d',
    })
  );
  router.get('/fonts/open-sans-license.txt', (_req, res) =>
    res.sendFile(join(fontDir, 'LICENSE'))
  );
  router.get('/effects/hero-shader.js', (_req, res) =>
    res.sendFile(resolve('dist/hero-shader.js'))
  );
  router.get('/server.css', (_req, res) =>
  res.sendFile(resolve('dist/server.css'))
);
console.log('Public folder:', publicRoot);
  router.use(
    express.static(publicRoot, {
      index: false,
      redirect: false,
      maxAge: '1h',
    })
  );

  registerDiscovery(router, urls);

  function render(res, { route, page, Component, status, eventQuery }) {
    if (route?.key === 'events') {
      const policy = res.get('Content-Security-Policy');
      res.set('Content-Security-Policy', policy.replace("form-action 'none'", "form-action 'self'"));
    }
    if (route?.key === 'home') {
      const policy = res.get('Content-Security-Policy');
      res.set(
        'Content-Security-Policy',
        policy.replace(
          "script-src 'none'",
          `script-src 'self'; style-src 'self' '${shaderStyle}'; img-src 'self' data:`
        )
      );
    }

    const data = catalog(content, clock());
    const props = { site: content.site, page, urls, data, eventQuery };
    const document = createElement(
      Document,
      { ...props, current: route?.key, path: route?.path },
      createElement(Component, props)
    );

    res
      .status(status)
      .set('Cache-Control', 'no-store')
      .type('html')
      .send('<!doctype html>' + renderToStaticMarkup(document));
  }

  function redirect(req, res, path) {
    const query = req.originalUrl.indexOf('?');
    res.redirect(
      308,
      urls.href(path) + (query < 0 ? '' : req.originalUrl.slice(query))
    );
  }

  if (urls.base) {
    app.get(urls.base, (req, res, next) => {
      // The parent app can match a trailing slash too. Let the mounted router handle it.
      if (req.path.endsWith('/')) return next();
      redirect(req, res, '/');
    });
  }

  for (const route of routes) {
    if (route.path !== '/') {
      router.get(route.path.slice(0, -1), (req, res) =>
        redirect(req, res, route.path)
      );
    }
    router.get(route.path, (req, res) =>
      render(res, {
        route,
        page: content.pages[route.key],
        Component: pages[route.key],
        status: 200,
        eventQuery: route.key === 'events' ? req.query : undefined,
      })
    );
  }

  app.use(urls.base || '/', router);

  app.use((_req, res) => {
    res.set('X-Robots-Tag', 'noindex');
    render(res, {
      page: {
        title: 'Page not found',
        intro: 'The page may have moved. Use the menu or return home.',
        description: 'Page not found.',
      },
      Component: NotFound,
      status: 404,
    });
  });

  app.use((error, _req, res, next) => {
    logger.error(error);
    if (res.headersSent) return next(error);
    res
      .status(500)
      .type('text')
      .send('The website could not load this page. Please try again later.');
  });

  return app;
}
