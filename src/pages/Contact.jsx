import { ActionLink, PageIntro } from '../components/ui/primitives.jsx';

export default function Contact({ site, page, urls }) {
  const contact = site.approvedContact;

  return (
    <>
      <PageIntro page={page} />
      <div className="container section contact-grid">
        <section className="panel">
          <h2>General enquiries</h2>
          {contact?.email ? (
            <ActionLink href={'mailto:' + contact.email}>
              {contact.email}
            </ActionLink>
          ) : contact?.url ? (
            <ActionLink href={contact.url}>
              Open the club’s contact channel
            </ActionLink>
          ) : (
            <>
              <p>
                A club contact address is pending publication. For institutional
                enquiries, visit the college website.
              </p>
              <ActionLink href={site.institutionUrl}>
                Visit the GRIET website
              </ActionLink>
            </>
          )}
          {site.location && <p>{site.location}</p>}
          {!!site.socials.length && (
            <ul>
              {site.socials.map((link) => (
                <li key={link.url}>
                  <ActionLink href={link.url}>{link.label}</ActionLink>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div>
          {site.joinUrl && (
            <section>
              <h2>Membership enquiries</h2>
              <ActionLink href={site.joinUrl}>
                Open membership information
              </ActionLink>
            </section>
          )}
          <section>
            <h2>Event registration</h2>
            <p>
              Check the Events page for the registration link for a specific
              event.
            </p>
            <ActionLink href={urls.href('/events/')}>View events</ActionLink>
          </section>
        </div>
      </div>
    </>
  );
}
