import {
  ActionLink,
  MediaFigure,
  PageIntro,
  Prose,
} from '../components/ui/primitives.jsx';
import { DemoLeader } from '../components/content/PresentationExamples.jsx';

export default function About({ page, site, urls }) {
  return (
    <>
      <PageIntro page={page} />
      <div className="container section">
        <section className="intro-grid">
          <div>
            <h2>Our purpose</h2>
            <p className="meta">{site.institutionName}</p>
          </div>
          <div>
            {page.mission && <p>{page.mission}</p>}
            <Prose body={page.body} />
            <MediaFigure image={site.hero} urls={urls} />
          </div>
        </section>

        {urls.demo && (
          <section className="section-gap">
            <h2>Club leadership</h2>
            <DemoLeader urls={urls} />
          </section>
        )}

        {!!page.activities.length && (
          <section className="panel section-gap">
            <h2>What members do</h2>
            {page.activities.map((activity) => (
              <div key={activity.title}>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </div>
            ))}
          </section>
        )}

        <section className="panel section-gap">
          <h2>Taking part</h2>
          <p>
            {page.participation ||
              'Check Events for published event details and Contact for membership enquiries.'}
          </p>
          <p>
            The wider AWS Student Builder Groups program connects students who
            want to explore cloud technology on campus.
          </p>
          <div className="actions">
            <ActionLink href="https://builder.aws.com/community/student-builder-groups">
              Explore the AWS program
            </ActionLink>
            <ActionLink href={urls.href('/team/')}>Meet the team</ActionLink>
            <ActionLink href={urls.href('/contact/')}>Contact</ActionLink>
          </div>
        </section>
      </div>
    </>
  );
}
