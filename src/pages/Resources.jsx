import { PageHero } from '../components/ui/PageHero.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { ResourceRow } from '../components/content/entries.jsx';
import { EmptyState } from '../components/ui/primitives.jsx';

const SKILL_BUILDER_INVITE_URL =
  'https://builder.aws.com?inviteId=b364306b-f25e-4ab9-85df-18c9ba038ffa';

const TUTORIAL_VIDEO = {
  src: '/AWS Registration video.mp4',
  poster: '/images/skill-builder-tutorial-thumb.jpg',
  title: 'AWS Skill Builder Registration Tutorial',
};

const REGISTRATION_STEPS = [
  {
    title: 'Open the Invite Link',
    description: 'Visit the provided registration link.',
  },
  {
    title: 'Sign In to AWS',
    description:
      'Sign in using your AWS account or create an account if required.',
  },
  {
    title: 'Follow the Tutorial',
    description: 'Follow the registration procedure shown in the screen recording.',
  },
  {
    title: 'Confirm Access',
    description: 'Complete the registration successfully.',
  },
  {
    title: 'Start Learning',
    description: 'Start exploring AWS Skill Builder.',
  },
];

const BENEFITS = [
  {
    icon: 'library',
    title: 'Extensive Course Library',
    description:
      'Explore 600+ courses across AWS Cloud, AI/ML, cybersecurity, and more.',
  },
  {
    icon: 'labs',
    title: 'Hands-on Learning',
    description:
      'Develop practical skills through interactive experiences and hands-on labs where available.',
  },
  {
    icon: 'cert',
    title: 'Certification Preparation',
    description:
      'Prepare for AWS certifications with structured learning paths and exam preparation.',
  },
  {
    icon: 'clock',
    title: 'Self-Paced Learning',
    description: 'Learn anytime and progress at your own speed.',
  },
  {
    icon: 'wrench',
    title: 'Industry-Ready Skills',
    description:
      'Build practical skills useful for projects and internships.',
  },
  {
    icon: 'growth',
    title: 'Career Growth',
    description:
      'Strengthen your technical knowledge and prepare for future opportunities.',
  },
];

const LEARNING_PLATFORMS = [
  {
    icon: 'cloud',
    badge: 'Digital Training',
    title: 'AWS Skill Builder',
    description:
      'Interactive digital courses, role-based learning plans, cloud labs, and certification exam prep built by AWS experts.',
    href: 'https://skillbuilder.aws/',
  },
  {
    icon: 'educate',
    badge: 'For Students',
    title: 'AWS Educate',
    description:
      'Free foundational cloud courses, hands-on labs, and beginner-friendly career pathways tailored for students.',
    href: 'https://aws.amazon.com/education/awseducate/',
  },
  {
    icon: 'docs',
    badge: 'Official Reference',
    title: 'AWS Documentation',
    description:
      'Comprehensive service guides, architecture tutorials, SDK examples, and API references for builders.',
    href: 'https://docs.aws.amazon.com/',
  },
  {
    icon: 'workshop',
    badge: 'Guided Builds',
    title: 'AWS Workshops',
    description:
      'Step-by-step hands-on workshops designed by AWS engineers to help you build real cloud solutions.',
    href: 'https://catalog.workshops.aws/',
  },
  {
    icon: 'cert',
    badge: 'Credentials',
    title: 'AWS Training and Certification',
    description:
      'Structured classroom and digital training pathways leading to globally recognized AWS certifications.',
    href: 'https://aws.amazon.com/training/',
  },
];

const LEARNING_ROADMAPS = [
  {
    level: 'Cloud Certification',
    title: 'AWS Cloud Practitioner',
    description:
      'Master core AWS services, cloud economics, security, and shared responsibility to prepare for CLF-C02.',
    milestones: ['Cloud Concepts', 'Core Services', 'Security & Pricing'],
    href: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  },
  {
    level: 'Foundation',
    title: 'Cloud Computing Fundamentals',
    description:
      'Understand IaaS, PaaS, SaaS, global regions, networking basics, and modern cloud deployment models.',
    milestones: ['Compute & Storage', 'Networking', 'Deployment Models'],
    href: 'https://aws.amazon.com/what-is-cloud-computing/',
  },
  {
    level: 'Emerging Tech',
    title: 'Artificial Intelligence and Machine Learning',
    description:
      'Explore machine learning workflows, foundation models, and managed AI services across the AWS stack.',
    milestones: ['ML Foundations', 'Model Training', 'Generative AI'],
    href: 'https://aws.amazon.com/machine-learning/',
  },
  {
    level: 'Web Engineering',
    title: 'Full Stack Web Development',
    description:
      'Learn semantic HTML, responsive CSS, modern JavaScript, APIs, and scalable web architecture.',
    milestones: ['HTML & CSS', 'JavaScript & UI', 'APIs & Hosting'],
    href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
  },
  {
    level: 'Core CS',
    title: 'Data Structures and Algorithms',
    description:
      'Build problem-solving speed with arrays, trees, graphs, dynamic programming, and complexity analysis.',
    milestones: ['Linear Structures', 'Trees & Graphs', 'Algorithms'],
    href: 'https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/',
  },
];

const STUDENT_OPPORTUNITIES = [
  {
    icon: 'cert',
    title: 'AWS Certifications',
    description:
      'Validate your cloud expertise with industry-recognized credentials from Foundational to Specialty levels.',
    href: 'https://aws.amazon.com/certification/',
    label: 'Explore Certification Paths',
    external: true,
  },
  {
    icon: 'workshop',
    title: 'Technical Workshops and Webinars',
    description:
      'Attend live technical deep dives, architecture walkthroughs, and hands-on builder sessions hosted by AWS.',
    href: 'https://aws.amazon.com/events/',
    label: 'Browse AWS Events',
    external: true,
  },
  {
    icon: 'trophy',
    title: 'Hackathons and Coding Competitions',
    description:
      'Test your engineering skills in timed coding contests, buildathons, and collaborative problem-solving challenges.',
    href: '/events/',
    label: 'Explore Club Events',
    external: false,
  },
  {
    icon: 'briefcase',
    title: 'Internship Preparation',
    description:
      'Combine structured roadmaps, portfolio projects, and cloud fluency to prepare for technical interviews.',
    href: '#learning-roadmaps',
    label: 'View Learning Roadmaps',
    external: false,
  },
  {
    icon: 'community',
    title: 'Community Learning and Project Development',
    description:
      'Collaborate with fellow GRIET builders through peer study groups, campus sessions, and team cloud projects.',
    href: '/events/',
    label: 'Join Community Sessions',
    external: false,
  },
];

function ResourceIcon({ name }) {
  switch (name) {
    case 'library':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="6" height="20" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <rect x="13" y="4" width="6" height="22" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <path d="M22.5 7.5 28 25" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M21 9l4.5-1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'labs':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M12 5h8M13 5v6.5L7.2 22.8A2.5 2.5 0 0 0 9.4 26.5h13.2a2.5 2.5 0 0 0 2.2-3.7L19 11.5V5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9.5 19.5h13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="14" cy="22.5" r="1.2" fill="currentColor" />
          <circle cx="18.5" cy="21.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'cert':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="13" r="8.5" stroke="currentColor" strokeWidth="2" />
          <path d="m12.5 13 2.5 2.5 4.8-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m12 21-1.5 7 5.5-2.8 5.5 2.8L20 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2" />
          <path d="M16 10v6.5l4.5 2.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'wrench':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="7" width="24" height="18" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d="m11 14-3 3 3 3M21 14l3 3-3 3M17.5 12l-3 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'growth':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M5 26h22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <rect x="7" y="18" width="4" height="8" rx="1" fill="currentColor" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.8" />
          <rect x="14" y="13" width="4" height="13" rx="1" fill="currentColor" fillOpacity="0.65" stroke="currentColor" strokeWidth="1.8" />
          <rect x="21" y="7" width="4" height="19" rx="1" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.8" />
          <path d="m7 14 7-5 4 3 7-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M9.5 23.5h13.5a5.5 5.5 0 0 0 .8-10.9A7.5 7.5 0 0 0 9.4 10.6 5.5 5.5 0 0 0 9.5 23.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M12 26.5c2.6 1.5 5.4 1.5 8 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'educate':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="m3 12 13-6.5L29 12l-13 6.5L3 12Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M8.5 15v6.5c0 2.2 3.4 4 7.5 4s7.5-1.8 7.5-4V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M27 13v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'docs':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M8 4h11l6 6v18H8V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M19 4v6h6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 15h9M12 19.5h9M12 24h5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'workshop':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="24" height="16" rx="2.5" stroke="currentColor" strokeWidth="2" />
          <path d="M11 26h10M16 22v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="m12 14 2.5-2.5L12 9M16.5 16H20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'trophy':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M10 6h12v7a6 6 0 0 1-12 0V6Z" stroke="currentColor" strokeWidth="2" />
          <path d="M10 8H6v3a4 4 0 0 0 4 4M22 8h4v3a4 4 0 0 1-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 19v6M11 26h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="10" width="24" height="16" rx="2.5" stroke="currentColor" strokeWidth="2" />
          <path d="M12 10V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3" stroke="currentColor" strokeWidth="2" />
          <path d="M4 16.5h24" stroke="currentColor" strokeWidth="2" />
          <rect x="14" y="14.5" width="4" height="4" rx="1" fill="currentColor" />
        </svg>
      );
    case 'community':
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="12" cy="11" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="22" cy="13" r="3" stroke="currentColor" strokeWidth="2" />
          <path d="M5 26a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M19 26a5.5 5.5 0 0 1 8-4.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function Resources({ data, site, urls }) {
  return (
    <div className="res-page-root">
      <PageHero
        title="Learning"
        accent="Resources"
        description="Explore AWS learning platforms, hands-on workshops, certification paths, and developer resources."
      >
        <div className="page-actions">
          <a className="theme-button theme-button--primary" href="#skill-builder">AWS Skill Builder Guide</a>
          <a className="theme-button" href="#learning-platforms">Explore Platforms</a>
        </div>
      </PageHero>

      <div className="page-container page-sections">
        <section
          className="res-section"
          id="skill-builder"
          aria-labelledby="skill-builder-heading"
        >
          <div className="content-card res-highlight-banner">
            <div>
              <h2 id="skill-builder-heading">
                AWS Skill Builder Registration Guide
              </h2>
              <p className="res-highlight-lead">
                Unlock curated cloud training, hands-on builder labs, and
                certification preparation using the official AWS Cloud Club GRIET
                invitation link.
              </p>

              <div className="page-actions">
                <a
                  className="theme-button theme-button--primary"
                  href={SKILL_BUILDER_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register Now <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="theme-button"
                  href="#registration-tutorial"
                >
                  Watch Registration Tutorial
                </a>
              </div>
            </div>
          </div>

          <div className="res-callout-note" role="note">
            <span className="res-callout-icon" aria-hidden="true">
              !
            </span>
            <p>
              <strong>Important Note:</strong> Please register through the
              invitation link above and follow the process shown in the screen
              recording to ensure successful registration.
            </p>
          </div>

          <div className="content-card res-tutorial-block" id="registration-tutorial">
            <div className="res-tutorial-info">
              <h3>Registration instructions</h3>
              <ol className="res-timeline">
                {REGISTRATION_STEPS.map((step) => (
                  <li key={step.title}>
                    <strong>{step.title}</strong>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
              <ul className="res-tutorial-checklist">
                <li>Use the invitation link above.</li>
                <li>Verify your AWS Builder ID or AWS account sign-in.</li>
                <li>Confirm Skill Builder access in your dashboard.</li>
              </ul>
            </div>

            <div className="res-tutorial-stage">
              <h3>Watch Registration Tutorial</h3>
              <video
                className="res-tutorial-video"
                poster={urls.href(TUTORIAL_VIDEO.poster)}
                controls
                playsInline
                preload="metadata"
                aria-label={TUTORIAL_VIDEO.title}
              >
                <source src={encodeURI(urls.href(TUTORIAL_VIDEO.src))} type="video/mp4" />
                Your browser does not support embedded MP4 videos.
              </video>
            </div>
          </div>
        </section>

        <section
          className="res-section"
          id="skill-builder-benefits"
          aria-labelledby="benefits-heading"
        >
          <SectionHeading id="benefits-heading">Benefits of AWS Skill Builder</SectionHeading>
          <p className="res-section-lead">
            Build practical cloud fluency through structured courses, labs, and
            exam readiness designed for students and aspiring builders.
          </p>

          <div className="res-benefits-grid">
            {BENEFITS.map((item) => (
              <article className="content-card" key={item.title}>
                <div className="res-benefit-visual">
                  <div className="res-icon-frame">
                    <ResourceIcon name={item.icon} />
                  </div>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="res-section"
          id="learning-platforms"
          aria-labelledby="platforms-heading"
        >
          <SectionHeading id="platforms-heading">Explore Learning Platforms</SectionHeading>
          <p className="res-section-lead">
            Start with trusted AWS learning portals for digital courses, guided
            workshops, technical documentation, and certifications.
          </p>

          <div className="res-five-grid">
            {LEARNING_PLATFORMS.map((platform) => (
              <a
                key={platform.title}
                className="content-card res-platform-card"
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="res-card-head">
                  <div className="res-icon-frame">
                    <ResourceIcon name={platform.icon} />
                  </div>
                  <span className="res-card-meta">{platform.badge}</span>
                </div>
                <h3>{platform.title}</h3>
                <p>{platform.description}</p>
                <span className="res-card-action">
                  Open Platform <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section
          className="res-section"
          id="learning-roadmaps"
          aria-labelledby="roadmaps-heading"
        >
          <SectionHeading id="roadmaps-heading">Learning Roadmaps</SectionHeading>
          <p className="res-section-lead">
            Choose a focused technical track and follow verified resources from
            core fundamentals to hands-on mastery.
          </p>

          <div className="res-five-grid">
            {LEARNING_ROADMAPS.map((roadmap) => (
              <article
                key={roadmap.title}
                className="content-card res-roadmap-card"
              >
                <div className="res-roadmap-top">
                  <span className="res-card-meta">{roadmap.level}</span>
                </div>
                <h3>{roadmap.title}</h3>
                <p>{roadmap.description}</p>
                <div className="res-milestones" aria-label="Roadmap milestones">
                  {roadmap.milestones.map((step) => (
                    <span className="res-milestone-chip" key={step}>
                      {step}
                    </span>
                  ))}
                </div>
                <a
                  className="res-roadmap-link"
                  href={roadmap.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore Roadmap <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          className="res-section"
          id="student-opportunities"
          aria-labelledby="opportunities-heading"
        >
          <SectionHeading id="opportunities-heading">Student Opportunities</SectionHeading>
          <p className="res-section-lead">
            Explore pathways to earn credentials, build real projects, and engage
            with cloud and developer communities at GRIET and beyond.
          </p>

          <div className="res-opportunities-grid">
            {STUDENT_OPPORTUNITIES.map((opp) => (
              <article className="content-card res-opportunity-card" key={opp.title}>
                <div className="res-opp-icon-col">
                  <div className="res-icon-frame">
                    <ResourceIcon name={opp.icon} />
                  </div>
                </div>
                <div className="res-opp-body">
                  <h3>{opp.title}</h3>
                  <p>{opp.description}</p>
                  {opp.external ? (
                    <a
                      className="res-opp-link"
                      href={opp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {opp.label} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <a
                      className="res-opp-link"
                      href={
                        opp.href.startsWith('/')
                          ? urls.href(opp.href)
                          : opp.href
                      }
                    >
                      {opp.label} <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <ResourceCatalog site={site} data={data} />
      </div>
    </div>
  );
}

function ResourceCatalog({ site, data }) {
  const groups = data.resources.filter(([, items]) => items.length);

  return (
    <section className="res-section" aria-labelledby="resource-catalog-heading">
      <SectionHeading id="resource-catalog-heading">Resource Catalog</SectionHeading>
      {!!data.starting.length && (
        <section className="panel">
          <h3>Start here</h3>
          <ol className="learning-list">
            {data.starting.map((item) => (
              <li key={item.id}>
                <a href={'#resource-' + item.id}>{item.title}</a>
              </li>
            ))}
          </ol>
        </section>
      )}

      {!groups.length && (
        <EmptyState
          href={site.resourceFallbackUrl || site.institutionUrl}
          label={
            site.resourceFallbackUrl
              ? 'Read the AWS cloud fundamentals guide'
              : 'Visit the GRIET website'
          }
        >
          Learning resources will appear here after review.
        </EmptyState>
      )}

      {!!groups.length && (
        <nav className="jump-links" aria-label="Browse by level">
          {groups.map(([level]) => (
            <a key={level} href={'#' + level}>
              {level}
            </a>
          ))}
        </nav>
      )}

      {groups.map(([level, items]) => (
        <section className="section-gap" key={level} id={level}>
          <h3 className="capitalize">{level}</h3>
          {items.map((item) => (
            <ResourceRow key={item.id} item={item} />
          ))}
        </section>
      ))}
    </section>
  );
}
