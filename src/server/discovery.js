import { routes } from '../config/routes.js';

export function registerDiscovery(router, urls) {
  router.get('/robots.txt', robotsResponse(urls));

  router.get('/sitemap.xml', (_req, res) => {
    if (!urls.indexable) {
      return res.sendStatus(404);
    }

    const entries = routes
      .map((route) => `<url><loc>${urls.absolute(route.path)}</loc></url>`)
      .join('');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`
      );
  });
}

export const robotsResponse = (urls) => (_req, res) =>
  res
    .type('text/plain')
    .send(
      urls.indexable
        ? `User-agent: *\nAllow: /\nSitemap: ${urls.absolute('/sitemap.xml')}\n`
        : 'User-agent: *\nAllow: /\n'
    );
