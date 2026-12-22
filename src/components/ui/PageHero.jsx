export function PageHero({ title, accent, description, className = '', children }) {
  return (
    <header className={['page-hero', className].filter(Boolean).join(' ')} data-enter="">
      <div className="container">
        <h1>{title} <span>{accent}</span></h1>
        <p>{description}</p>
        {children}
      </div>
    </header>
  );
}
