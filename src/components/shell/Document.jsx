import { PageBackground } from '../ui/PageBackground.jsx';
import { routes } from '../../config/routes.js';
import { SocialIcons } from '../ui/SocialIcons.jsx';

function Navigation({ urls, current }) {
  return (
    <nav aria-label="Main navigation">
      <ul className="nav-links">
        {routes.map((route) => (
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

export function SiteFooter({ site, urls }) {
  return (
    <footer id="contact" className="site-footer closing" aria-label="Contact">
      <div className="container wrap footer-grid">
        <div>
          <p className="footer-brand">{site.displayName}</p>
          <p>{site.institutionName}</p>
        </div>
        <div className="footer-navigation">
          <nav aria-label="Footer navigation">
            <ul className="footer-links">
              {routes.map((route) => (
                <li key={route.key}>
                  <a href={urls.href(route.path)}>{route.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <SocialIcons />
        </div>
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
        <link rel="stylesheet" href={urls.href('/styles/tokens.css?v=theme-2')} />
        <link rel="stylesheet" href={urls.href('/styles/base.css?v=shared-layout')} />
        <link rel="stylesheet" href={urls.href('/styles/presentation.css?v=theme-3')} />
        <link rel="stylesheet" href={urls.href('/styles/background.css?v=theme-2')} />
        <link rel="stylesheet" href={urls.href('/styles/shared.css?v=theme-2')} />
        {current === 'home' && <link rel="stylesheet" href={urls.href('/styles/home.css?v=shared-layout')} />}
        {current === 'about' && <link rel="stylesheet" href={urls.href('/styles/about.css?v=theme-2')} />}
        {current === 'events' && (
          <link rel="stylesheet" href={urls.href('/styles/events.css?v=vertical-cards-1')} />
        )}
        {current === 'registration' && (
          <link rel="stylesheet" href={urls.href('/styles/registration.css?v=2')} />
        )}
        {current === 'resources' && (
          <link rel="stylesheet" href={urls.href('/styles/resources.css?v=theme-2')} />
        )}
        {current === 'team' && <link rel="stylesheet" href={urls.href('/styles/team.css?v=theme-2')} />}
      </head>
      <body data-page={current}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader site={site} urls={urls} current={current} />
        <main id="main-content" tabIndex={-1}>
          {current !== 'home' && <PageBackground shared />}
          {children}
        </main>
        <SiteFooter site={site} urls={urls} />
      </body>
    </html>
  );
}
