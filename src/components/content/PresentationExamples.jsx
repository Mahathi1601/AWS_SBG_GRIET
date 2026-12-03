export function DemoGallery({ urls }) {
  return (
    <section className="demo-gallery" aria-labelledby="demo-gallery-title">
      <p className="demo-label">Sample album · Illustrative photograph</p>
      <h2 id="demo-gallery-title">Workshop photo preview</h2>
      <div className="photo-frame">
        <img
          src={urls.href('/images/demo-workshop.jpg')}
          alt="Illustrative photograph of a group working together around a table"
          width="1100"
          height="733"
          loading="lazy"
        />
      </div>
      <p className="meta">Sample photograph from <a href="https://unsplash.com/">Unsplash</a>.</p>
    </section>
  );
}
