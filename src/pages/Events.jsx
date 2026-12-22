import { EmptyState, OptionalLink, Prose } from '../components/ui/primitives.jsx';
import { fullDate, ist } from '../lib/catalog.js';

const cloudVerse = {
  id: 'cloud-verse',
  title: 'Cloud Verse',
  dateLabel: 'January 20–21',
  format: 'Hands-on Workshop',
  summary: 'AWS Amplify and AWS Bedrock',
  venueLabel: 'GRIET College',
  canRegister: true,
  registrationUrl: 'https://forms.gle/eqs7jerkrYs9kdkC8',
  cover: { src: '/images/cloud-verse.jpg', alt: 'AWS logo over Earth', width: 736, height: 417 },
};

const icons = {
  search: 'M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  place: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  calendar: 'M7 3v4m10-4v4M4 10h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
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
  </div>;
}

function Cloud({ className }) {
  return <svg className={className} viewBox="0 -16 220 128" aria-hidden="true" focusable="false">
    <path d="M39 106a34 34 0 1 1 12-66 48 48 0 0 1 91-14 37 37 0 0 1 53 38 22 22 0 0 1 0 42Z"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>;
}

function EventCard({ event, urls }) {
  const hasRegistration = event.canRegister && event.registrationUrl;
  return <article className="schedule-card" id={'event-' + event.id}>
    <EventCover event={event} urls={urls} />
    <div className="schedule-card-body">
      <h3>{event.title}</h3>
      {event.dateLabel
        ? <p className="schedule-more">{event.format}<br />{event.summary}</p>
        : event.format && <span className="schedule-format">{event.format}</span>}
      <ul className="schedule-details">
        <li>
          <Icon name="calendar" />
          {event.dateLabel || <time dateTime={event.startAt}>
            {!event.scheduled && 'Originally scheduled · '}{shortDate(event.startAt)}
          </time>}
        </li>
        <li><Icon name="place" /><span>{event.venueLabel}</span></li>
      </ul>
      {!event.dateLabel && <details className="schedule-more">
        <summary>Event details</summary>
        <p>{clock(event.startAt)} – {fullDate(event.startAt) !== fullDate(event.endAt) && fullDate(event.endAt) + ', '}{clock(event.endAt)} IST</p>
        {event.speaker && <p>Speaker: {event.speaker}</p>}
        {event.summary && <p>{event.summary}</p>}
        <Prose body={event.body} />
      </details>}
      {event.status && event.status !== 'registration open' && <p className="status">{event.status}</p>}
      <div className="schedule-card-actions">
        {hasRegistration && <OptionalLink className="schedule-register" href={event.registrationUrl}>
          Register Now<span className="events-sr-only"> for {event.title}</span>
        </OptionalLink>}
        {hasRegistration && event.closesAt && <small className="schedule-deadline">Closes {fullDate(event.closesAt)}, {clock(event.closesAt)} IST</small>}
        {event.recapUrl && <a href={event.recapUrl}>Read the recap</a>}
        {event.album && <a href={urls.href('/gallery/#album-' + event.album.id)}>View photos</a>}
      </div>
    </div>
  </article>;
}

export default function Events({ page, data, urls, eventQuery }) {
  const query = typeof eventQuery?.q === 'string' ? eventQuery.q.trim().slice(0, 120) : '';
  const announced = [...data.upcoming, ...data.past].some(event => event.id === cloudVerse.id);
  const upcoming = announced ? data.upcoming : [cloudVerse, ...data.upcoming];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = event => {
    const searchable = [event.title, event.summary, event.format, event.speaker, event.venueLabel, event.dateLabel, event.topic, ...(event.tags || [])].join(' ').toLowerCase();
    return words.every(word => searchable.includes(word));
  };
  const visible = upcoming.filter(matches);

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
          <button type="submit" aria-label="Apply event search"><Icon name="search" /></button>
          <input id="event-search" name="q" type="search" maxLength={120} defaultValue={query} placeholder="Search events" />
        </div>
      </form>
    </div></header>

    <div className="container events-schedule">
      <section aria-labelledby="upcoming-events">
        <div className="schedule-heading">
          <h2 id="upcoming-events"><Icon name="calendar" /> Featured Events</h2>
        </div>
        {visible.length > 0 ? <div className="schedule-grid schedule-featured">{visible.map(event => <EventCard key={event.id} event={event} urls={urls} />)}</div> :
          <EmptyState href={query ? urls.href('/events/') : undefined}
            label="Clear search">{query ? 'No upcoming events match your search.' : 'No upcoming events have been announced.'}</EmptyState>}
      </section>
    </div>
  </div>;
}
