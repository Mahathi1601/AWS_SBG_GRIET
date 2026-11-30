import { EmptyState, OptionalLink, Prose } from '../components/ui/primitives.jsx';
import { fullDate, ist } from '../lib/catalog.js';

const topics = [
  ['all', 'All Events'],
  ['cloud', 'Cloud Computing'],
  ['genai', 'Generative AI'],
  ['serverless', 'Serverless'],
];

const samples = [
  {
    id: 'sample-cloud-practitioner', topic: 'cloud', format: 'Bootcamp',
    title: 'AWS Cloud Practitioner Bootcamp',
    summary: 'A hands-on masterclass covering the fundamentals of the AWS Certified Cloud Practitioner certification.',
    startAt: '2026-12-14T10:00:00+05:30', endAt: '2026-12-14T13:30:00+05:30',
    venueLabel: 'Hybrid / GRIET Lab 3', speaker: 'AWS Community Hero',
    tags: ['CloudPractitioner', 'HandsOn'],
  },
  {
    id: 'sample-bedrock', topic: 'genai', format: 'AI Seminar',
    title: 'Generative AI on AWS with Amazon Bedrock',
    summary: 'Explore foundation models, prompt engineering, and building generative AI applications with Bedrock and Titan.',
    startAt: '2026-12-20T14:00:00+05:30', endAt: '2026-12-20T16:30:00+05:30',
    venueLabel: 'GRIET Seminar Hall 1', speaker: 'AWS Solutions Architect',
    tags: ['GenAI', 'Bedrock'],
  },
  {
    id: 'sample-lambda', topic: 'serverless', format: 'Deep Dive',
    title: 'Serverless Architecture & Lambda Deep Dive',
    summary: 'Build scalable microservices with AWS Lambda, API Gateway, DynamoDB, and the AWS SAM framework.',
    startAt: '2027-01-08T11:00:00+05:30', endAt: '2027-01-08T13:00:00+05:30',
    venueLabel: 'Online / Google Meet', speaker: 'AWS Student Ambassador',
    tags: ['Serverless', 'DevOps'],
  },
];

const icons = {
  search: 'M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  time: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  place: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  speaker: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3 14H5v-2a7 7 0 0 1 14 0Z',
};

function Icon({ name }) {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={icons[name]} />
  </svg>;
}

const clock = value => ist(value, { hour: 'numeric', minute: '2-digit', hour12: true });

function EventCard({ event, urls }) {
  const date = fullDate(event.startAt);
  const endDate = fullDate(event.endAt);
  return <article className="schedule-card" id={'event-' + event.id}>
    <div className="schedule-card-top">
      <span className="schedule-format" data-topic={event.topic}>{event.format || 'Event'}</span>
      <time dateTime={event.startAt}>{date}</time>
    </div>
    <h3>{event.title}</h3>
    <p className="schedule-summary">{event.summary}</p>
    <ul className="schedule-details">
      <li><Icon name="time" /><span>{clock(event.startAt)} – {date !== endDate && endDate + ', '}{clock(event.endAt)} IST</span></li>
      <li><Icon name="place" /><span>{event.venueLabel}</span></li>
      {event.speaker && <li><Icon name="speaker" /><span>Speaker: {event.speaker}</span></li>}
    </ul>
    {!!event.tags?.length && <ul className="schedule-tags">{event.tags.map(tag => <li key={tag}>#{tag}</li>)}</ul>}
    {event.status && <p className="status">{event.status}</p>}
    <Prose body={event.body} />
    <div className="schedule-card-actions">
      {(event.canRegister || event.sample) && <OptionalLink className="schedule-register" href={event.canRegister ? event.registrationUrl : undefined}>
        Register Now <span aria-hidden="true">→</span>
        {event.canRegister && <span className="events-sr-only"> for {event.title}</span>}
      </OptionalLink>}
      {event.canRegister && <small className="schedule-deadline">Closes {fullDate(event.closesAt)}, {clock(event.closesAt)} IST</small>}
      {event.recapUrl && <a href={event.recapUrl}>Read the recap</a>}
      {event.album && <a href={urls.href('/gallery/#album-' + event.album.id)}>View photos</a>}
    </div>
  </article>;
}

export default function Events({ page, site, data, urls, eventQuery }) {
  const query = typeof eventQuery?.q === 'string' ? eventQuery.q.trim().slice(0, 120) : '';
  const topic = topics.find(([id]) => id === eventQuery?.topic)?.[0] || 'all';
  const showSamples = urls.demo && !data.upcoming.length;
  const upcoming = showSamples ? samples.map(event => ({ ...event, sample: true })) : data.upcoming;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = event => {
    if (topic !== 'all' && event.topic !== topic) return false;
    const topicLabel = topics.find(([id]) => id === event.topic)?.[1];
    const searchable = [event.title, event.summary, event.format, event.speaker, topicLabel, ...(event.tags || [])].join(' ').toLowerCase();
    return words.every(word => searchable.includes(word));
  };
  const visible = upcoming.filter(matches);
  const past = data.past.filter(matches);

  return <>
    <header className="events-intro" data-enter=""><div className="container">
      <h1>{page.title}</h1>
      <p>{page.intro}<br />Times are shown in <strong>India Standard Time (UTC+05:30).</strong></p>
      <form className="events-controls" method="get" action={urls.href('/events/')} role="search" aria-label="Find events">
        <div className="events-search">
          <label className="events-sr-only" htmlFor="event-search">Search events</label>
          <button type="submit" name="topic" value={topic} aria-label="Apply event search"><Icon name="search" /></button>
          <input id="event-search" name="q" type="search" maxLength={120} defaultValue={query} placeholder="Search by title, topic, or speaker…" />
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
          <div><p className="schedule-kicker">{showSamples ? 'Sample semester schedule' : 'Semester schedule'}</p>
            <h2 id="upcoming-events">Upcoming Events</h2></div>
          <p className="schedule-count">{visible.length} {showSamples ? 'sample' : 'upcoming'} {visible.length === 1 ? 'session' : 'sessions'}</p>
        </div>
        {visible.length > 0 ? <div className="schedule-grid">{visible.map(event => <EventCard key={event.id} event={event} urls={urls} />)}</div> :
          <EmptyState href={query || topic !== 'all' ? urls.href('/events/') : undefined}
            label="Clear filters">{query || topic !== 'all' ? 'No upcoming events match your search.' : 'No upcoming events have been announced.'}</EmptyState>}
      </section>

      {past.length > 0 && <section className="events-archive"><h2>Past Events</h2>
        <div className="schedule-grid">{past.map(event => <EventCard key={event.id} event={event} urls={urls} />)}</div>
      </section>}

      <section className="events-join">
        <h2>Join the AWS Student Builder Group</h2>
        <p>Meet other builders at GRIET and take part in workshops, cloud labs, and student projects.</p>
        <OptionalLink className="button events-join-button" href={site.eventJoinUrl}>Join Now <span aria-hidden="true">→</span></OptionalLink>
      </section>
    </div>

    {urls.demo && <section className="events-stats" aria-label="Sample club metrics"><div className="container">
      <p className="events-stats-label">Sample club metrics</p>
      <dl>
        <div><dt>Students upskilled</dt><dd>50+</dd></div>
        <div><dt>Hands-on labs</dt><dd>15+</dd></div>
        <div><dt>AWS certifications</dt><dd>40+</dd></div>
        <div><dt>Free and student-led</dt><dd>100%</dd></div>
      </dl>
    </div></section>}
  </>;
}
