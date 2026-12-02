import { EventRow } from '../components/content/entries.jsx';
import { EmptyState, PageIntro } from '../components/ui/primitives.jsx';
import { ist } from '../lib/catalog.js';
import { DemoEvent } from '../components/content/PresentationExamples.jsx';

export default function Events({ page, data, urls }) {
  const years = [
    ...new Set(data.past.map((event) => ist(event.startAt, { year: 'numeric' }))),
  ];

  return (
    <>
      <PageIntro page={page} />
      <div className="container section">
        <section>
          <h2>Upcoming events</h2>
          {data.upcoming.length ? (
            data.upcoming.map((event) => (
              <EventRow key={event.id} event={event} urls={urls} />
            ))
          ) : (
            <EmptyState
              href={urls.href('/resources/')}
              label="Explore resources"
            >
              No upcoming events have been announced.
            </EmptyState>
          )}
        </section>

        {urls.demo && (
          <section className="section-gap">
            <h2>Workshop preview</h2>
            <DemoEvent />
          </section>
        )}

        {years.length > 0 && (
          <section className="section-gap">
            <h2>Past events</h2>
            {years.map((year) => (
              <div key={year}>
                <p className="year-label">{year}</p>
                {data.past
                  .filter(
                    (event) => ist(event.startAt, { year: 'numeric' }) === year
                  )
                  .map((event) => (
                    <EventRow key={event.id} event={event} urls={urls} />
                  ))}
              </div>
            ))}
          </section>
        )}
      </div>
    </>
  );
}
