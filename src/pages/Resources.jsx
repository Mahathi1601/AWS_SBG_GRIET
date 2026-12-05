const SKILL_BUILDER_INVITE_URL =
  'https://builder.aws.com?inviteId=b364306b-f25e-4ab9-85df-18c9ba038ffa';

const SKILL_BUILDER_HOME_URL = 'https://skillbuilder.aws/';

/**
 * Update `src` with a local file path (for example, '/videos/skill-builder-tutorial.mp4')
 * when the registration screen recording is ready to publish.
 */
const TUTORIAL_VIDEO = {
  src: '/AWS Registration video.mp4',
  poster: '/images/skill-builder-tutorial-thumb.jpg',
  title: 'AWS Skill Builder Registration Tutorial',
};

const REGISTRATION_STEPS = [
  {
    number: '01',
    title: 'Open the Invite Link',
    description: 'Visit the provided registration link.',
  },
  {
    number: '02',
    title: 'Sign In to AWS',
    description:
      'Sign in using your AWS account or create an account if required.',
  },
  {
    number: '03',
    title: 'Follow the Tutorial',
    description: 'Follow the registration procedure shown in the screen recording.',
  },
  {
    number: '04',
    title: 'Confirm Access',
    description: 'Complete the registration successfully.',
  },
  {
    number: '05',
    title: 'Start Learning',
    description: 'Start exploring AWS Skill Builder.',
  },
];

const BENEFITS = [
  {
    icon: 'library',
    tag: '600+ Courses',
    title: 'Extensive Course Library',
    description:
      'Explore AWS Cloud, AI/ML, cybersecurity, cloud computing, and more.',
  },
  {
    icon: 'labs',
    tag: 'Practical Labs',
    title: 'Hands-on Learning',
    description:
      'Develop practical skills through interactive experiences and hands-on labs where available.',
  },
  {
    icon: 'cert',
    tag: 'Exam Readiness',
    title: 'Certification Preparation',
    description:
      'Prepare for AWS certifications with structured learning paths and exam preparation.',
  },
  {
    icon: 'clock',
    tag: 'Flexible Schedule',
    title: 'Self-Paced Learning',
    description: 'Learn anytime and progress at your own speed.',
  },
  {
    icon: 'wrench',
    tag: 'Project Ready',
    title: 'Industry-Ready Skills',
    description:
      'Build practical skills useful for projects and internships.',
  },
  {
    icon: 'growth',
    tag: 'Future Pathways',
    title: 'Career Growth',
    description:
      'Strengthen your technical knowledge and prepare for future opportunities.',
  },
];

const LEARNING_PLATFORMS = [
  {
    id: 'resource-skill-builder',
    icon: 'cloud',
    badge: 'Digital Training',
    title: 'AWS Skill Builder',
    description:
      'Interactive digital courses, role-based learning plans, cloud labs, and certification exam prep built by AWS experts.',
    href: 'https://skillbuilder.aws/',
    featured: true,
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
    id: 'resource-aws-documentation',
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
    track: 'Track 01',
    level: 'Cloud Certification',
    title: 'AWS Cloud Practitioner',
    description:
      'Master core AWS services, cloud economics, security, and shared responsibility to prepare for CLF-C02.',
    milestones: ['Cloud Concepts', 'Core Services', 'Security & Pricing'],
    href: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  },
  {
    id: 'resource-cloud-fundamentals',
    track: 'Track 02',
    level: 'Foundation',
    title: 'Cloud Computing Fundamentals',
    description:
      'Understand IaaS, PaaS, SaaS, global regions, networking basics, and modern cloud deployment models.',
    milestones: ['Compute & Storage', 'Networking', 'Deployment Models'],
    href: 'https://aws.amazon.com/what-is-cloud-computing/',
  },
  {
    track: 'Track 03',
    level: 'Emerging Tech',
    title: 'Artificial Intelligence and Machine Learning',
    description:
      'Explore machine learning workflows, foundation models, and managed AI services across the AWS stack.',
    milestones: ['ML Foundations', 'Model Training', 'Generative AI'],
    href: 'https://aws.amazon.com/machine-learning/',
  },
  {
    track: 'Track 04',
    level: 'Web Engineering',
    title: 'Full Stack Web Development',
    description:
      'Learn semantic HTML, responsive CSS, modern JavaScript, APIs, and scalable web architecture.',
    milestones: ['HTML & CSS', 'JavaScript & UI', 'APIs & Hosting'],
    href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
  },
  {
    track: 'Track 05',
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
          <rect x="4" y="6" width="6" height="20" rx="1.5" stroke="#EAF3FF" strokeWidth="2" />
          <rect x="13" y="4" width="6" height="22" rx="1.5" stroke="#60A5FA" strokeWidth="2" />
          <path d="M22.5 7.5 28 25" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M21 9l4.5-1.5" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'labs':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M12 5h8M13 5v6.5L7.2 22.8A2.5 2.5 0 0 0 9.4 26.5h13.2a2.5 2.5 0 0 0 2.2-3.7L19 11.5V5"
            stroke="#EAF3FF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9.5 19.5h13" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="14" cy="22.5" r="1.2" fill="#FF9900" />
          <circle cx="18.5" cy="21.5" r="1" fill="#60A5FA" />
        </svg>
      );
    case 'cert':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="13" r="8.5" stroke="#EAF3FF" strokeWidth="2" />
          <path d="m12.5 13 2.5 2.5 4.8-5" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m12 21-1.5 7 5.5-2.8 5.5 2.8L20 21" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="#EAF3FF" strokeWidth="2" />
          <path d="M16 10v6.5l4.5 2.5" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="16" r="1.5" fill="#60A5FA" />
        </svg>
      );
    case 'wrench':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="7" width="24" height="18" rx="3" stroke="#EAF3FF" strokeWidth="2" />
          <path d="m11 14-3 3 3 3M21 14l3 3-3 3M17.5 12l-3 10" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'growth':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M5 26h22" stroke="#EAF3FF" strokeWidth="2" strokeLinecap="round" />
          <rect x="7" y="18" width="4" height="8" rx="1" fill="#2563EB" fillOpacity="0.45" stroke="#60A5FA" strokeWidth="1.8" />
          <rect x="14" y="13" width="4" height="13" rx="1" fill="#2563EB" fillOpacity="0.65" stroke="#60A5FA" strokeWidth="1.8" />
          <rect x="21" y="7" width="4" height="19" rx="1" fill="#FF9900" fillOpacity="0.35" stroke="#FF9900" strokeWidth="1.8" />
          <path d="m7 14 7-5 4 3 7-6" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M9.5 23.5h13.5a5.5 5.5 0 0 0 .8-10.9A7.5 7.5 0 0 0 9.4 10.6 5.5 5.5 0 0 0 9.5 23.5Z"
            stroke="#EAF3FF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M12 26.5c2.6 1.5 5.4 1.5 8 0" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'educate':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="m3 12 13-6.5L29 12l-13 6.5L3 12Z" stroke="#EAF3FF" strokeWidth="2" strokeLinejoin="round" />
          <path d="M8.5 15v6.5c0 2.2 3.4 4 7.5 4s7.5-1.8 7.5-4V15" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
          <path d="M27 13v8" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'docs':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M8 4h11l6 6v18H8V4Z" stroke="#EAF3FF" strokeWidth="2" strokeLinejoin="round" />
          <path d="M19 4v6h6" stroke="#60A5FA" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 15h9M12 19.5h9M12 24h5.5" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'workshop':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="24" height="16" rx="2.5" stroke="#EAF3FF" strokeWidth="2" />
          <path d="M11 26h10M16 22v4" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
          <path d="m12 14 2.5-2.5L12 9M16.5 16H20" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'trophy':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M10 6h12v7a6 6 0 0 1-12 0V6Z" stroke="#EAF3FF" strokeWidth="2" />
          <path d="M10 8H6v3a4 4 0 0 0 4 4M22 8h4v3a4 4 0 0 1-4 4" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 19v6M11 26h10" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="10" width="24" height="16" rx="2.5" stroke="#EAF3FF" strokeWidth="2" />
          <path d="M12 10V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3" stroke="#60A5FA" strokeWidth="2" />
          <path d="M4 16.5h24" stroke="#FF9900" strokeWidth="2" />
          <rect x="14" y="14.5" width="4" height="4" rx="1" fill="#FF9900" />
        </svg>
      );
    case 'community':
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="12" cy="11" r="4" stroke="#EAF3FF" strokeWidth="2" />
          <circle cx="22" cy="13" r="3" stroke="#FF9900" strokeWidth="2" />
          <path d="M5 26a7 7 0 0 1 14 0" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
          <path d="M19 26a5.5 5.5 0 0 1 8-4.8" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function Resources({ urls }) {
  return (
    <div className="res-page-root">
      {/* 1. HERO SECTION */}
      <header className="res-hero">
        <div className="res-hero-grid">
          <div className="res-hero-copy">
            <span className="res-hero-line" aria-hidden="true" />
            <h1>
              Explore. Learn. <span>Build. Grow.</span>
            </h1>
            <p className="res-hero-desc">
              Discover the best learning resources, cloud technologies,
              certification opportunities, and developer tools to accelerate
              your technical journey.
            </p>
            <div className="res-hero-actions">
              <a className="res-btn res-btn-primary" href="#skill-builder">
                AWS Skill Builder Guide <span aria-hidden="true">→</span>
              </a>
              <a
                className="res-btn res-btn-outline"
                href="#learning-platforms"
              >
                Explore Platforms
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* 2. AWS SKILL BUILDER REGISTRATION GUIDE */}
      <section
        className="res-section"
        id="skill-builder"
        aria-labelledby="skill-builder-heading"
      >
        <div className="res-highlight-banner">
          <div className="res-highlight-main">
            <span className="res-badge-orange">
              Featured Student Resource
            </span>
            <h2 id="skill-builder-heading">
              AWS Skill Builder Registration Guide
            </h2>
            <p className="res-highlight-lead">
              Unlock curated cloud training, hands-on builder labs, and
              certification preparation using the official AWS Cloud Club GRIET
              invitation link.
            </p>

            <div className="res-invite-box">
              <span className="res-invite-label">Official Registration Link</span>
              <a
                className="res-invite-url"
                href={SKILL_BUILDER_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SKILL_BUILDER_INVITE_URL}
              </a>
            </div>

            <div className="res-highlight-cta-row">
              <a
                className="res-btn res-btn-primary res-btn-lg"
                href={SKILL_BUILDER_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Register Now <span aria-hidden="true">↗</span>
              </a>
              <a
                className="res-btn res-btn-outline"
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
            attached link only and follow the process shown in the screen
            recording to ensure successful registration.
          </p>
        </div>

        {/* Registration Steps Timeline */}
        <div className="res-timeline-block">
          <div className="res-subsection-head">
            <h3>Step-by-Step Registration Process</h3>
            <p>Complete these five steps in order to finish your registration.</p>
          </div>

          <ol className="res-timeline">
            {REGISTRATION_STEPS.map((step) => (
              <li className="res-timeline-card" key={step.number}>
                <div className="res-step-badge">{step.number}</div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Video Section */}
        <div className="res-tutorial-block" id="registration-tutorial">
          <div className="res-tutorial-info">
            <span className="res-eyebrow-orange">Guided Walkthrough</span>
            <h3>Watch Registration Tutorial</h3>
            <p>
              Follow the step-by-step screen recording before submitting your
              registration so your AWS Skill Builder invite links correctly to
              your account.
            </p>
            <ul className="res-tutorial-checklist">
              <li>Use the exact invitation link provided above</li>
              <li>Verify your AWS Builder ID or AWS account sign-in</li>
              <li>Confirm your Skill Builder access appears in your dashboard</li>
            </ul>
          </div>

          <div className="res-tutorial-stage">
            {TUTORIAL_VIDEO.src ? (
              <video
                className="res-tutorial-video"
                poster={
                  TUTORIAL_VIDEO.poster
                    ? encodeURI(
                        TUTORIAL_VIDEO.poster.startsWith('/')
                          ? urls.href(TUTORIAL_VIDEO.poster)
                          : TUTORIAL_VIDEO.poster
                      )
                    : undefined
                }
                controls
                playsInline
                preload="metadata"
                aria-label={TUTORIAL_VIDEO.title}
              >
                <source
                  src={encodeURI(
                    TUTORIAL_VIDEO.src.startsWith('/')
                      ? urls.href(TUTORIAL_VIDEO.src)
                      : TUTORIAL_VIDEO.src
                  )}
                  type="video/mp4"
                />
                Your browser does not support embedded MP4 videos.
              </video>
            ) : (
              <div
                className="res-tutorial-placeholder"
                role="region"
                aria-label="Screen recording tutorial placeholder"
              >
                <div className="res-video-topbar" aria-hidden="true">
                  <span className="res-dot res-dot-orange" />
                  <span className="res-dot" />
                  <span className="res-dot" />
                  <span className="res-video-filename">
                    skill-builder-registration-walkthrough.mp4
                  </span>
                </div>
                <div className="res-play-emblem" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                  </svg>
                </div>
                <p className="res-placeholder-title">
                  Screen Recording Tutorial Area
                </p>
                <p className="res-placeholder-sub">
                  Add your video file path to <code>TUTORIAL_VIDEO.src</code>{' '}
                  in <code>Resources.jsx</code> to publish the walkthrough.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. BENEFITS OF AWS SKILL BUILDER */}
      <section
        className="res-section"
        id="skill-builder-benefits"
        aria-labelledby="benefits-heading"
      >
        <div className="res-section-heading">
          <span aria-hidden="true">✦</span>
          <h2 id="benefits-heading">Benefits of AWS Skill Builder</h2>
          <div className="res-heading-line" aria-hidden="true" />
        </div>
        <p className="res-section-lead">
          Build practical cloud fluency through structured courses, labs, and
          exam readiness designed for students and aspiring builders.
        </p>

        <div className="res-benefits-grid">
          {BENEFITS.map((item) => (
            <article className="res-benefit-card" key={item.title}>
              <div className="res-benefit-visual">
                <div className="res-icon-frame">
                  <ResourceIcon name={item.icon} />
                </div>
                <span className="res-benefit-tag">{item.tag}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. EXPLORE LEARNING PLATFORMS */}
      <section
        className="res-section"
        id="learning-platforms"
        aria-labelledby="platforms-heading"
      >
        <div className="res-section-heading">
          <span aria-hidden="true">☁</span>
          <h2 id="platforms-heading">Explore Learning Platforms</h2>
          <div className="res-heading-line" aria-hidden="true" />
        </div>
        <p className="res-section-lead">
          Start with trusted AWS learning portals for digital courses, guided
          workshops, technical documentation, and certifications.
        </p>

        <div className="res-five-grid">
          {LEARNING_PLATFORMS.map((platform) => (
            <a
              key={platform.title}
              id={platform.id}
              className={`res-platform-card${platform.featured ? ' is-featured' : ''}`}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="res-card-head">
                <div className="res-icon-frame">
                  <ResourceIcon name={platform.icon} />
                </div>
                <span className="res-pill-blue">{platform.badge}</span>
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

      {/* 5. LEARNING ROADMAPS */}
      <section
        className="res-section"
        id="learning-roadmaps"
        aria-labelledby="roadmaps-heading"
      >
        <div className="res-section-heading">
          <span aria-hidden="true">▱</span>
          <h2 id="roadmaps-heading">Learning Roadmaps</h2>
          <div className="res-heading-line" aria-hidden="true" />
        </div>
        <p className="res-section-lead">
          Choose a focused technical track and follow verified resources from
          core fundamentals to hands-on mastery.
        </p>

        <div className="res-five-grid">
          {LEARNING_ROADMAPS.map((roadmap) => (
            <article
              key={roadmap.title}
              id={roadmap.id}
              className="res-roadmap-card"
            >
              <div className="res-roadmap-top">
                <span className="res-roadmap-track">{roadmap.track}</span>
                <span className="res-pill-blue">{roadmap.level}</span>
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

      {/* 6. STUDENT OPPORTUNITIES */}
      <section
        className="res-section"
        id="student-opportunities"
        aria-labelledby="opportunities-heading"
      >
        <div className="res-section-heading">
          <span aria-hidden="true">♟</span>
          <h2 id="opportunities-heading">Student Opportunities</h2>
          <div className="res-heading-line" aria-hidden="true" />
        </div>
        <p className="res-section-lead">
          Explore pathways to earn credentials, build real projects, and engage
          with cloud and developer communities at GRIET and beyond.
        </p>

        <div className="res-opportunities-grid">
          {STUDENT_OPPORTUNITIES.map((opp, index) => (
            <article className="res-opportunity-card" key={opp.title}>
              <div className="res-opp-icon-col">
                <div className="res-icon-frame">
                  <ResourceIcon name={opp.icon} />
                </div>
                <span className="res-opp-index">0{index + 1}</span>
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

      {/* 7. FINAL CALL-TO-ACTION */}
      <section
        className="res-section res-final-section"
        aria-labelledby="final-cta-heading"
      >
        <div className="res-final-cta">
          <div className="res-final-copy">
            <span className="res-badge-orange">AWS Cloud Club GRIET</span>
            <h2 id="final-cta-heading">Your Learning Journey Starts Here!</h2>
            <p>
              Explore new technologies, gain hands-on experience, build
              innovative projects, and develop industry-ready skills.
            </p>
          </div>
          <div className="res-final-actions">
            <a
              className="res-btn res-btn-primary res-btn-lg"
              href={SKILL_BUILDER_HOME_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start Learning Today <span aria-hidden="true">↗</span>
            </a>
            <a className="res-btn res-btn-outline" href="#skill-builder">
              View Registration Guide
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
