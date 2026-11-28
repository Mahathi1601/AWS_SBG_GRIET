import { fullDate, ist } from '../../lib/catalog.js';
import { ActionLink, MediaFigure, Prose } from '../ui/primitives.jsx';

const time = (value) =>
  ist(value, { hour: 'numeric', minute: '2-digit', hour12: true });

export function EventRow({ event, urls, preview = false }) {
  const id = 'event-' + event.id;
  const date = fullDate(event.startAt);
  const endDate = fullDate(event.endAt);

  return (
    <article className="event-row" id={preview ? undefined : id}>
      <div className="date-rail" aria-hidden="true">
        <b>{ist(event.startAt, { day: '2-digit' })}</b>
        <span>{ist(event.startAt, { month: 'short' })}</span>
      </div>
      <div className="event-copy">
        <h3>{event.title}</h3>
        <p>{event.summary}</p>
        <p className="meta">
          {!event.scheduled && 'Originally scheduled · '}
          <time dateTime={event.startAt}>
            {date}, {time(event.startAt)}
          </time>
          {' to '}
          <time dateTime={event.endAt}>
            {date !== endDate && endDate + ', '}
            {time(event.endAt)}
          </time>
          {' IST · '}
          {event.venueLabel}
          {' · '}
          {event.mode}
        </p>
        {event.status && <p className="status">{event.status}</p>}
        {preview ? (
          <ActionLink href={urls.href('/events/#' + id)}>
            View event details
          </ActionLink>
        ) : (
          <>
            <Prose body={event.body} />
            {event.canRegister && (
              <p>
                <ActionLink primary href={event.registrationUrl}>
                  Register for {event.title}
                </ActionLink>
                <span className="deadline">
                  Closes{' '}
                  <time dateTime={event.closesAt}>
                    {fullDate(event.closesAt)}, {time(event.closesAt)} IST
                  </time>
                </span>
              </p>
            )}
            {event.recapUrl && (
              <ActionLink href={event.recapUrl}>Read the recap</ActionLink>
            )}
            {event.album && (
              <ActionLink href={urls.href('/gallery/#album-' + event.album.id)}>
                View photos
              </ActionLink>
            )}
          </>
        )}
      </div>
    </article>
  );
}

export function ResourceRow({ item }) {
  return (
    <article className="resource-row" id={'resource-' + item.id}>
      <p className="meta">
        {item.provider} · {item.format}
      </p>
      <h3>
        {/* The level heading is one level above this entry. */}
        <a href={item.url}>{item.title}</a>
      </h3>
      <p>{item.outcome}</p>
      {item.prerequisites && (
        <p className="meta">Before you start · {item.prerequisites}</p>
      )}
      {item.accessNote && <p className="meta">{item.accessNote}</p>}
      <Prose body={item.body} />
    </article>
  );
}

export function PersonEntry({ person, urls }) {
  return (
    <article className="person">
      <h3>{person.displayName}</h3>
      <p className="role">{person.role}</p>
      <MediaFigure image={person.portrait} urls={urls} />
      {person.remit && <p>{person.remit}</p>}
    </article>
  );
}

export function AlbumSection({ album, event, urls }) {
  return (
    <section className="album" id={'album-' + album.id}>
      <h2>{album.occasionTitle}</h2>
      <p className="meta">
        <time dateTime={album.date}>{fullDate(album.date)}</time>
      </p>
      <Prose body={album.body} />
      <div className="gallery-grid">
        {album.photos.map((image) => (
          <MediaFigure
            key={image.src}
            image={image}
            urls={urls}
            sizes={
              image === album.photos[0]
                ? '(min-width: 72rem) 66vw, 100vw'
                : undefined
            }
          />
        ))}
      </div>
      {event && (
        <ActionLink href={urls.href('/events/#event-' + event.id)}>
          View event details
        </ActionLink>
      )}
    </section>
  );
}
