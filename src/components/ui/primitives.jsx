import MarkdownIt from 'markdown-it';

const markdown = new MarkdownIt({ html: false }).disable([
  'image',
  'link',
  'autolink',
]);

export function OptionalLink({ href, className, children }) {
  return href ? <a className={className} href={href}>{children}</a> :
    <span className={className} role="link" aria-disabled="true">{children}</span>;
}

export function Prose({ body }) {
  if (!body) return null;
  return (
    <div
      className="prose"
      dangerouslySetInnerHTML={{ __html: markdown.render(body) }}
    />
  );
}

export function ActionLink({ href, children, primary = false }) {
  if (!href) return null;
  return (
    <a className={primary ? 'button' : 'action'} href={href}>
      {children}
    </a>
  );
}

export function PageIntro({ page }) {
  return (
    <header className="page-intro" data-enter="">
      <div className="container">
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
      </div>
    </header>
  );
}

export function EmptyState({ children, href, label }) {
  return (
    <div className="empty-state">
      <p>{children}</p>
      <ActionLink href={href}>{label}</ActionLink>
    </div>
  );
}

export function MediaFigure({
  image,
  urls,
  hero = false,
  sizes = '(min-width: 72rem) 33vw, (min-width: 48rem) 50vw, 100vw',
}) {
  if (!image) return null;

  const srcSet = image.variants
    ?.map((variant) => `${urls.href(variant.src)} ${variant.width}w`)
    .join(', ');

  return (
    <figure className="media">
      <picture>
        <img
          src={urls.href(image.src)}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={hero ? 'eager' : 'lazy'}
          fetchPriority={hero ? 'high' : undefined}
          decoding="async"
        />
      </picture>
      <figcaption>
        {image.caption}
        {image.credit && <small>{image.credit}</small>}
      </figcaption>
    </figure>
  );
}
