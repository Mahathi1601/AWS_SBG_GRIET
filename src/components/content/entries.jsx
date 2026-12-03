import { fullDate } from '../../lib/catalog.js';
import { ActionLink, MediaFigure, Prose } from '../ui/primitives.jsx';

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
