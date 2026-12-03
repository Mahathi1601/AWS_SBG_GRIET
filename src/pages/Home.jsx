import { ActionLink, EmptyState, MediaFigure } from '../components/ui/primitives.jsx';
import { EventPreview } from '../components/content/entries.jsx';

export default function Home({ site, page, data, urls }) {
  return (
    <>
      <section className="hero" data-enter="" aria-labelledby="hero-title">
        <div className="container wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">GRIET · Hyderabad</p>
            <h1 id="hero-title">{site.displayName}</h1>
            <p className="hero-lead">{page.intro}</p>
            <div className="actions">
              <ActionLink href={urls.href('/events/')} primary>
                View events <span aria-hidden="true">↗</span>
              </ActionLink>
              <ActionLink href={urls.href('/resources/')}>
                Explore resources
              </ActionLink>
            </div>
          </div>

          {site.hero ? (
            <MediaFigure
              image={site.hero}
              urls={urls}
              hero
              sizes="(min-width: 72rem) 40vw, 100vw"
            />
          ) : (
            <div className="cloud-visual" data-visual="" aria-hidden="true">
              <div className="shader-layer" data-hero-shader="" />
              <div className="cloud-grid" />
              <div className="cloud-path">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section overview">
        <div className="container wrap">
          <h2>Events and learning</h2>
          <div className="overview-grid">
            <div>
              <h3>Upcoming events</h3>
              {data.featured ? (
                <EventPreview event={data.featured} urls={urls} />
              ) : (
                <EmptyState href={urls.href('/events/')} label="Visit Events">
                  No upcoming events have been announced.
                </EmptyState>
              )}
            </div>

            {data.starting.length > 0 && (
              <div>
                <h3>Start learning</h3>
                <ol className="learning-list">
                  {data.starting.map((item) => (
                    <li key={item.id}>
                      <a href={urls.href('/resources/#resource-' + item.id)}>
                        {item.title}
                      </a>
                      <p>{item.outcome}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section home-about" data-moment="word-highlight">
        <div className="container wrap intro-grid">
          <div>
            <h2>About the group</h2>
            <p className="mo-wh__text">
              The group brings GRIET students together to{' '}
              <strong>build on AWS</strong> and share what they learn with
              classmates.
            </p>
            <div className="actions">
              <ActionLink href={urls.href('/about/')} primary>
                Explore the club
              </ActionLink>
              <ActionLink href={urls.href('/team/')}>Meet the team</ActionLink>
            </div>
          </div>
          <div className="photo-frame">
            <img
              src={urls.href('/images/griet-campus.jpg')}
              alt="GRIET campus entrance"
              width="1522"
              height="1033"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
