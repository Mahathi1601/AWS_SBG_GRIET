export function DemoLeader({ urls, compact = false }) {
  return (
    <article
      className={`demo-leader panel${compact ? ' demo-leader-compact' : ''}`}
    >
      <div className="photo-frame">
        <img
          src={urls.href('/images/demo-leader.jpg')}
          alt="Illustrative portrait for the sample leader profile"
          width="720"
          height="720"
          loading="lazy"
        />
      </div>
      <div className="demo-copy">
        <p className="demo-label">Sample profile · Illustrative portrait</p>
        <h3>Student club lead</h3>
        <p>
          Plans the semester’s workshops, welcomes new members and helps project
          teams find mentors.
        </p>
      </div>
    </article>
  );
}

export function DemoEvent() {
  return (
    <article className="event-row demo-event">
      <div className="date-rail">
        <b>90</b>
        <span>minutes</span>
      </div>
      <div className="event-copy">
        <p className="demo-label">Sample event</p>
        <h3>Deploy your first website on AWS</h3>
        <p>
          Bring a laptop and a simple HTML page. The session walks through
          hosting the page on Amazon S3 and serving it through CloudFront.
        </p>
        <p className="meta">Beginner workshop · Illustrative agenda</p>
      </div>
    </article>
  );
}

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
    </section>
  );
}
