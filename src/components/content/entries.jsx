import { Prose } from '../ui/primitives.jsx';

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
