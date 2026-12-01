import { EmptyState, OptionalLink, Prose } from '../components/ui/primitives.jsx';
import { fullDate, ist } from '../lib/catalog.js';

const topics = [
  ['all', 'All Events'],
  ['cloud', 'Cloud Computing'],
  ['genai', 'Generative AI'],
  ['serverless', 'Serverless'],
];

const previewEvents = [
  {
    id: 'cloud-practitioner', topic: 'cloud', format: 'Certification Prep', artwork: 'bootcamp',
    title: 'AWS Cloud Practitioner Bootcamp',
    summary: 'A hands-on masterclass covering the fundamentals of the AWS Certified Cloud Practitioner certification.',
    startAt: '2026-12-14T10:00:00+05:30', endAt: '2026-12-14T13:30:00+05:30',
    venueLabel: 'GRIET Lab 3', speaker: 'AWS Community Hero',
    tags: ['CloudPractitioner', 'HandsOn'],
  },
  {
    id: 'bedrock', topic: 'genai', format: 'Hands-on Workshop', artwork: 'bedrock',
    title: 'Generative AI with Amazon Bedrock',
    summary: 'Explore foundation models, prompt engineering, and building generative AI applications with Bedrock and Titan.',
    startAt: '2026-12-20T14:00:00+05:30', endAt: '2026-12-20T16:30:00+05:30',
    venueLabel: 'GRIET Seminar Hall 1', speaker: 'AWS Solutions Architect',
    tags: ['GenAI', 'Bedrock'],
  },
  {
    id: 'lambda', topic: 'serverless', format: 'Technical Workshop', artwork: 'lambda',
    title: 'Serverless Architecture & Lambda',
    summary: 'Build scalable microservices with AWS Lambda, API Gateway, DynamoDB, and the AWS SAM framework.',
    startAt: '2027-01-08T11:00:00+05:30', endAt: '2027-01-08T13:00:00+05:30',
    venueLabel: 'Online', speaker: 'AWS Student Ambassador',
    tags: ['Serverless', 'DevOps'],
  },
];

const previewArchive = [
  { id: 'fundamentals', title: 'Cloud Fundamentals', topic: 'cloud', artwork: 'fundamentals' },
  { id: 'build-on-aws', title: 'Build on AWS', topic: 'serverless', artwork: 'build' },
  { id: 'builder-meetup', title: 'Student Builder Meetup', topic: 'cloud', artwork: 'meetup' },
];

const icons = {
  search: 'M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  place: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  calendar: 'M7 3v4m10-4v4M4 10h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
  archive: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  play: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-11-4 6 4-6 4Z',
};

function Icon({ name }) {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={icons[name]} />
  </svg>;
}

const clock = value => ist(value, { hour: 'numeric', minute: '2-digit', hour12: true });
const shortDate = value => ist(value, { day: 'numeric', month: 'short', year: 'numeric' });

function EventCover({ event, urls }) {
  return <div className="schedule-cover">
    {event.cover && <img src={urls.href(event.cover.src)} alt={event.cover.alt}
      width={event.cover.width} height={event.cover.height} loading="lazy" />}
    {event.artwork && <img src={urls.href('/images/events-' + event.artwork + '.jpg')}
      alt="" width="296" height="160" />}
  </div>;
}

function Cloud({ className }) {
  return <svg className={className} viewBox="0 -16 220 128" aria-hidden="true" focusable="false">
    <path d="M39 106a34 34 0 1 1 12-66 48 48 0 0 1 91-14 37 37 0 0 1 53 38 22 22 0 0 1 0 42Z"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>;
}

function EventCard({ event, urls }) {
  const date = fullDate(event.startAt);
  const endDate = fullDate(event.endAt);
  const hasRegistration = event.canRegister && event.registrationUrl;
  return <article className="schedule-card" id={'event-' + event.id}>
    <EventCover event={event} urls={urls} />
    <div className="schedule-card-body">
      <h3>{event.title}</h3>
      {event.format && <span className="schedule-format">{event.format}</span>}
      <ul className="schedule-details">
        <li><Icon name="calendar" /><time dateTime={event.startAt}>{!event.scheduled && !event.artwork && 'Originally scheduled · '}{shortDate(event.startAt)}</time></li>
        <li><Icon name="place" /><span>{event.venueLabel}</span></li>
      </ul>
      {!event.artwork && <details className="schedule-more">
        <summary>Event details</summary>
        <p>{clock(event.startAt)} – {date !== endDate && endDate + ', '}{clock(event.endAt)} IST</p>
        {event.speaker && <p>Speaker: {event.speaker}</p>}
        {event.summary && <p>{event.summary}</p>}
        <Prose body={event.body} />
      </details>}
      {event.status && event.status !== 'registration open' && <p className="status">{event.status}</p>}
      <div className="schedule-card-actions">
        {(hasRegistration || event.artwork) && <OptionalLink className="schedule-register" href={hasRegistration || undefined}>
          Register Now{hasRegistration && <span className="events-sr-only"> for {event.title}</span>}
        </OptionalLink>}
        {hasRegistration && <small className="schedule-deadline">Closes {fullDate(event.closesAt)}, {clock(event.closesAt)} IST</small>}
        {event.recapUrl && <a href={event.recapUrl}>Read the recap</a>}
        {event.album && <a href={urls.href('/gallery/#album-' + event.album.id)}>View photos</a>}
      </div>
    </div>
  </article>;
}

function ArchiveCard({ event, urls }) {
  return <article className="schedule-card archive-card" id={'event-' + event.id}>
    <EventCover event={event} urls={urls} />
    <div className="schedule-card-body">
      <h3>{event.title}</h3>
      {event.startAt && <p className="schedule-summary">{fullDate(event.startAt)} · {event.venueLabel}</p>}
      {event.status && <p className="status">{event.status}</p>}
      {event.body && <details className="schedule-more"><summary>Event details</summary><Prose body={event.body} /></details>}
      <div className="archive-actions">
        {(event.recapUrl || event.artwork) && <OptionalLink className="archive-recap" href={event.recapUrl}>
          <Icon name="play" /><span className="archive-recap-label">View Recap</span> <span aria-hidden="true">→</span>
          {event.recapUrl && <span className="events-sr-only"> for {event.title}</span>}
        </OptionalLink>}
        {event.album && <a href={urls.href('/gallery/#album-' + event.album.id)}>View photos</a>}
      </div>
    </div>
  </article>;
}

export default function Events({ page, data, urls, eventQuery }) {
  const query = typeof eventQuery?.q === 'string' ? eventQuery.q.trim().slice(0, 120) : '';
  const topic = topics.find(([id]) => id === eventQuery?.topic)?.[0] || 'all';
  const upcoming = urls.demo && !data.upcoming.length ? previewEvents : data.upcoming;
  const archive = urls.demo && !data.past.length ? previewArchive : data.past;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = event => {
    if (topic !== 'all' && event.topic !== topic) return false;
    const topicLabel = topics.find(([id]) => id === event.topic)?.[1];
    const searchable = [event.title, event.summary, event.format, event.speaker, topicLabel, ...(event.tags || [])].join(' ').toLowerCase();
    return words.every(word => searchable.includes(word));
  };
  const visible = upcoming.filter(matches);
  const past = archive.filter(matches);

  return <div className="events-page">
    <div className="events-decoration" aria-hidden="true">
      <Cloud className="events-cloud events-cloud-top" />
      <Cloud className="events-cloud events-cloud-bottom" />
    </div>
    <header className="events-intro" data-enter=""><div className="container">
      <h1>Events &amp; <span>Workshops</span></h1>
      <p>{page.intro}</p>
      <form className="events-controls" method="get" action={urls.href('/events/')} role="search" aria-label="Find events">
        <div className="events-search">
          <label className="events-sr-only" htmlFor="event-search">Search events</label>
          <button type="submit" name="topic" value={topic} aria-label="Apply event search"><Icon name="search" /></button>
          <input id="event-search" name="q" type="search" maxLength={120} defaultValue={query} placeholder="Search events" />
        </div>
        <div className="events-filters" role="group" aria-label="Filter by topic">
          {topics.map(([key, label]) => <button key={key} type="submit" name="topic" value={key}
            aria-pressed={key === topic}>{label}</button>)}
        </div>
      </form>
    </div></header>

    <div className="container events-schedule">
      <section aria-labelledby="upcoming-events">
        <div className="schedule-heading">
          <h2 id="upcoming-events"><Icon name="calendar" /> Featured Events</h2>
        </div>
        {visible.length > 0 ? <div className="schedule-grid schedule-featured">{visible.map(event => <EventCard key={event.id} event={event} urls={urls} />)}</div> :
          <EmptyState href={query || topic !== 'all' ? urls.href('/events/') : undefined}
            label="Clear filters">{query || topic !== 'all' ? 'No upcoming events match your search.' : 'No upcoming events have been announced.'}</EmptyState>}
      </section>

      {past.length > 0 && <section className="events-archive" aria-labelledby="past-events">
        <div className="schedule-heading"><h2 id="past-events"><Icon name="archive" /> Past Events</h2></div>
        <div className="schedule-grid">{past.map(event => <ArchiveCard key={event.id} event={event} urls={urls} />)}</div>
      </section>}
    </div>
  </div>;
}
