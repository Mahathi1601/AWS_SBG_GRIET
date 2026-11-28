import { PersonEntry } from '../components/content/entries.jsx';
import {
  ActionLink,
  EmptyState,
  PageIntro,
} from '../components/ui/primitives.jsx';
import { DemoLeader } from '../components/content/PresentationExamples.jsx';

export default function Team({ site, page, data, urls }) {
  const groups = data.people.filter(([, people]) => people.length);

  return (
    <>
      <PageIntro page={page} />
      <div className="container section">
        {site.activeTerm && (
          <p className="meta">Academic term · {site.activeTerm}</p>
        )}

        {groups.length ? (
          <>
            {groups.map(([label, people]) => (
              <section className="roster" key={label}>
                <h2>{label}</h2>
                <div className="people-grid">
                  {people.map((person) => (
                    <PersonEntry key={person.id} person={person} urls={urls} />
                  ))}
                </div>
              </section>
            ))}
            <ActionLink href={urls.href('/contact/')}>
              Contact the group
            </ActionLink>
          </>
        ) : (
          <>
            <EmptyState
              href={urls.href('/contact/')}
              label="Go to Contact"
            >
              For current team enquiries, please use the Contact page.
            </EmptyState>
            {urls.demo && (
              <section className="section-gap">
                <h2>Example team profile</h2>
                <DemoLeader urls={urls} compact />
              </section>
            )}
          </>
        )}
      </div>
    </>
  );
}
