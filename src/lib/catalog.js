export const levels = ['beginner', 'intermediate', 'advanced'];

export const peopleGroups = [
  ['faculty', 'Faculty coordination'],
  ['student-leadership', 'Student leadership'],
  ['contributors', 'Contributors'],
];

const byId = (a, b) => a.id.localeCompare(b.id);

export function catalog(data, now) {
  const albums = [...data.albums].sort(
    (a, b) => b.date.localeCompare(a.date) || byId(a, b)
  );

  const events = data.events.map((event) => {
    const start = Date.parse(event.startAt);
    const end = Date.parse(event.endAt);
    const period = end <= now ? 'past' : start > now ? 'upcoming' : 'ongoing';
    const scheduled = event.scheduleState === 'scheduled';
    const canRegister =
      scheduled &&
      event.registrationState === 'open' &&
      now < Date.parse(event.closesAt);
    const status = !scheduled
      ? event.scheduleState
      : canRegister
        ? 'registration open'
        : event.registrationState === 'unavailable'
          ? ''
          : 'registration closed';

    return {
      ...event,
      start,
      period,
      scheduled,
      canRegister,
      status,
      album: albums.find((album) => album.eventId === event.id),
    };
  });

  const upcoming = events
    .filter((event) => event.period !== 'past')
    .sort(
      (a, b) =>
        Number(b.period === 'ongoing' && b.scheduled) -
          Number(a.period === 'ongoing' && a.scheduled) ||
        a.start - b.start ||
        byId(a, b)
    );

  const past = events
    .filter((event) => event.period === 'past')
    .sort((a, b) => b.start - a.start || byId(a, b));

  const starting = data.resources
    .filter((resource) => resource.startOrder)
    .sort((a, b) => a.startOrder - b.startOrder);

  return {
    albums,
    upcoming,
    past,
    starting,
    featured: upcoming.find((event) => event.scheduled),
    eventsById: new Map(events.map((event) => [event.id, event])),
    resources: levels.map((level) => [
      level,
      data.resources
        .filter((item) => item.level === level)
        .sort((a, b) => a.order - b.order || byId(a, b)),
    ]),
    people: peopleGroups.map(([group, label]) => [
      label,
      data.people
        .filter(
          (person) =>
            person.group === group && person.term === data.site.activeTerm
        )
        .sort((a, b) => a.order - b.order || byId(a, b)),
    ]),
  };
}

export const ist = (value, options) =>
  new Intl.DateTimeFormat('en-IN', {
    ...options,
    timeZone: 'Asia/Kolkata',
  }).format(new Date(value));

export const fullDate = (value) =>
  ist(value, { day: 'numeric', month: 'long', year: 'numeric' });
