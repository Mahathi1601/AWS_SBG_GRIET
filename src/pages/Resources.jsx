import { ResourceRow } from '../components/content/entries.jsx';
import {
  ActionLink,
  EmptyState,
  PageIntro,
} from '../components/ui/primitives.jsx';

export default function Resources({ page, site, data, urls }) {
  const groups = data.resources.filter(([, items]) => items.length);

  return (
    <>
      <PageIntro page={page} />
      <div className="container section">
        {!!data.starting.length && (
          <section className="panel">
            <h2>Start here</h2>
            <ol className="learning-list">
              {data.starting.map((item) => (
                <li key={item.id}>
                  <a href={'#resource-' + item.id}>{item.title}</a>
                </li>
              ))}
            </ol>
          </section>
        )}

        {!groups.length && (
          <EmptyState
            href={site.resourceFallbackUrl || urls.href('/contact/')}
            label={
              site.resourceFallbackUrl
                ? 'Read the AWS cloud fundamentals guide'
                : 'Contact'
            }
          >
            Learning resources will appear here after review.
          </EmptyState>
        )}

        {!!groups.length && (
          <nav className="jump-links" aria-label="Browse by level">
            {groups.map(([level]) => (
              <a key={level} href={'#' + level}>
                {level}
              </a>
            ))}
          </nav>
        )}

        {groups.map(([level, items]) => (
          <section className="section-gap" key={level} id={level}>
            <h2 className="capitalize">{level}</h2>
            {items.map((item) => (
              <ResourceRow key={item.id} item={item} />
            ))}
          </section>
        ))}

        <p className="section-gap">
          <ActionLink href={urls.href('/contact/')}>
            Suggest a correction
          </ActionLink>
        </p>
      </div>
    </>
  );
}
