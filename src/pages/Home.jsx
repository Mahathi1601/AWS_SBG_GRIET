const principles = [
  ['book', 'Learn', 'Workshops'],
  ['terminal', 'Build', 'Cloud projects'],
  ['people', 'Connect', 'Community'],
];

const iconPaths = {
  book: 'M12 6c-3-2-6-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2Zm0 0v15',
  terminal: 'M7 8l4 4-4 4m7 0h4M5 3h14a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z',
  people: 'M8 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8 0a3 3 0 1 0 0-6M1 21v-1a7 7 0 0 1 14 0v1m4 0v-1a6 6 0 0 0-3-5',
};

function HomeIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={iconPaths[name]} />
    </svg>
  );
}

function HomeDestinationCard({ href, image, title, description, action }) {
  return (
    <a className="home-card" href={href} aria-label={action}>
      <img src={image.src} width={image.width} height={image.height} alt="" loading="lazy" />
      <div className="home-card-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <span>{action} <span aria-hidden="true">→</span></span>
      </div>
    </a>
  );
}

export default function Home({ page, urls }) {
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-backdrop" aria-hidden="true">
          <span className="home-outline">AWS</span>
          <span className="home-dots" />
          <svg className="home-cloud" viewBox="0 0 140 84" fill="none" stroke="currentColor" strokeWidth="2" focusable="false">
            <path d="M139 77H29a24 24 0 1 1 11-45A32 32 0 0 1 101 23a27 27 0 0 1 38 22" />
          </svg>
        </div>
        <div className="home-container home-hero-content">
          <div>
            <h1 id="hero-title">Build with<br /><span>AWS</span> at<br />GRIET.</h1>
            <p>{page.intro}</p>
            <a className="home-cta" href="#about-the-club">Explore the club</a>
          </div>
          <ul className="home-principles">
            {principles.map(([icon, title, description]) => (
              <li key={title}>
                <HomeIcon name={icon} />
                <div><strong>{title}</strong><p>{description}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about-the-club" className="home-introduction home-container" aria-labelledby="home-about-title">
        <div className="home-section-title">
          <HomeIcon name="people" />
          <h2 id="home-about-title">About the club</h2>
        </div>
        <p className="home-about-copy">At GRIET, students explore cloud computing together through workshops, technical talks and hands-on projects.</p>
        <a className="home-team-link" href={urls.href('/team/')}>Meet the team <span aria-hidden="true">→</span></a>
        <div className="home-destinations">
          <HomeDestinationCard href={urls.href('/events/')}
            image={{ src: urls.href('/images/events-bootcamp.jpg'), width: 296, height: 160 }}
            title="Events & workshops" description="Find a talk or hands-on lab." action="Explore events" />
          <HomeDestinationCard href={urls.href('/resources/')}
            image={{ src: urls.href('/images/home-learning-resources.svg'), width: 320, height: 300 }}
            title="Learning resources" description="Explore AWS guides and courses." action="Browse resources" />
        </div>
      </section>
    </div>
  );
}
