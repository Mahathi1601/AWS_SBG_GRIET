import { routes } from '../../config/routes.js';

function Navigation({ urls, current }) {
  return (
    <nav aria-label="Main navigation">
      <ul className="nav-links">
        {routes.filter(route => current !== 'events' || route.key !== 'contact').map((route) => (
          <li key={route.key}>
            <a
              href={urls.href(route.path)}
              aria-current={current === route.key ? 'page' : undefined}
            >
              {route.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteHeader({ site, urls, current }) {
  const currentRoute = current
    ? routes.find((route) => route.key === current)
    : undefined;

  return (
    <header className="site-header nav">
      <div className="container wrap site-header-inner">
        <a className="brand" href={urls.href('/')}>
          {site.displayName} <span className="brand-campus">GRIET</span>
        </a>
        <div className="nav-wide">
          <Navigation urls={urls} current={current} />
        </div>
        <details className="nav-compact">
          <summary>
            Menu{currentRoute && <span> · {currentRoute.label}</span>}
          </summary>
          <Navigation urls={urls} current={current} />
        </details>
      </div>
    </header>
  );
}

export function SiteFooter({ site, urls, current }) {
  return (
    <footer className="site-footer closing">
      <div className="container wrap footer-grid">
        <div>
          <p className="footer-brand">{site.displayName}</p>
          <a href={site.institutionUrl}>{site.institutionName}</a>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="footer-links">
            {routes.filter(route => current !== 'events' || route.key !== 'contact').map((route) => (
              <li key={route.key}>
                <a href={urls.href(route.path)}>{route.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {current !== 'events' && <p className="photo-credits">
          Campus image from the{' '}
          <a href="https://sushmitha1912.github.io/aws_griet/">GRIET club demo</a>.
          {urls.demo && (
            <>
              {' '}
              Sample photography from <a href="https://unsplash.com/">Unsplash</a>.
            </>
          )}
        </p>}
      </div>
    </footer>
  );
}

export function Document({ site, urls, current, path, page, children }) {
  const title =
    current === 'home'
      ? `${site.displayName} at GRIET`
      : `${page.title} | ${site.displayName} at GRIET`;
  const canonical = path && urls.absolute(path);

  return (
    <html lang="en" data-type="software">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
        <title>{title}</title>
        <meta name="description" content={page.description} />
        {canonical && <link rel="canonical" href={canonical} />}
        {(!urls.indexable || !current) && (
          <meta name="robots" content="noindex, follow" />
        )}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={page.description} />
        {canonical && <meta property="og:url" content={canonical} />}
        {site.hero && (
          <>
            <meta property="og:image" content={urls.absolute(site.hero.src)} />
            <meta property="og:image:alt" content={site.hero.alt} />
          </>
        )}
        <link rel="stylesheet" href={urls.href('/styles/tokens.css')} />
        <link rel="stylesheet" href={urls.href('/styles/base.css')} />
        <link rel="stylesheet" href={urls.href('/styles/presentation.css')} />
        {current === 'about' && <link rel="stylesheet" href={urls.href('/styles/about.css')} />}
        {current === 'events' && <link rel="stylesheet" href={urls.href('/styles/events.css?v=vertical-cards-1')} />}
        {current === 'team' && <link rel="stylesheet" href={urls.href('/styles/team.css')} />}
        {current === 'home' && (
          <script src={urls.href('/effects/hero-shader.js')} defer />
        )}
        {current === 'home' && (
          <script
            type="module"
            src={urls.href('/assets/moments/moments.js')}
          />
        )}
      </head>
      <body data-page={current}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader site={site} urls={urls} current={current} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter site={site} urls={urls} current={current} />
      </body>
    </html>
  );
}
