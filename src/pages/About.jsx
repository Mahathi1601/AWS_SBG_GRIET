import { ActionLink } from '../components/ui/primitives.jsx';

const leaders = [
  {
    name: 'Dr. J. Praveen',
    role: 'Principal at Gokaraju Rangaraju Institute of Engineering and Technology',
    photo: '/images/AWS PRINCIPAL.jpeg'
  },
  {
    name: 'Dr. A. Vinay Kumar',
    role: 'Dean Student Affairs - GRIET',
    photo: '/images/AWS DSA.jpeg'
  },
  {
    name: 'Dr. G. Karuna',
    role: 'Head of the Department - AIML',
    photo: '/images/AWS HOD.jpeg'
  },
  {
    name: 'Dr. T. Swathi',
    role: 'Faculty Coordinator - AIML',
    photo: '/images/AWS COORDINATOR.jpeg'
  }
];

const activities = [
  {
    icon: '💻',
    title: 'Workshops & Trainings',
    description:
      'Hands-on sessions on AWS services and cloud technologies.'
  },
  {
    icon: '</>',
    title: 'Hackathons & Buildathons',
    description:
      'Collaborative events to ideate, build and solve real-world problems.'
  },
  {
    icon: '☁',
    title: 'Projects & Innovation',
    description:
      'Encouraging students to build cloud-based solutions.'
  },
  {
    icon: '👥',
    title: 'Community & Learning',
    description:
      'A platform to learn, share, and grow together.'
  }
];

export default function About({ urls }) {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero" data-enter="">

        <div className="hero-content">
          <span className="hero-line"></span>

          <h1>
            About <span>Us</span>
          </h1>

          <p>
            The AWS Student Builder Group at Gokaraju Rangaraju
            Institute of Engineering and Technology is a student-driven
            community that empowers learners to build, innovate,
            and grow with AWS technologies.
          </p>

          <div className="hero-buttons">
            <ActionLink href={urls.href('/events/')}>
              ▦ Explore Events
            </ActionLink>
          </div>
        </div>

        {/* AWS CAMPUS ILLUSTRATION */}
        <div className="hero-illustration" aria-hidden="true">

          <div className="cloud-icon">☁</div>
          <div className="aws-label">aws</div>

          <div className="campus-illustration">
            <div className="campus-roof"></div>

            <div className="campus-building">
              <h3>Gokaraju Rangaraju</h3>
              <p>Institute of Engineering and Technology</p>

              <div className="campus-windows">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>

            <div className="campus-ground"></div>
          </div>

        </div>
      </section>


      {/* MISSION AND VISION */}
      <section className="mission-vision">

        <article className="vision-card">
          <div className="vision-icon">🎯</div>

          <div>
            <h2>Our Mission</h2>
            <p>
              To build a vibrant learning community that empowers
              students with cloud computing skills, real-world
              experience, and innovation using AWS technologies.
            </p>
          </div>
        </article>

        <article className="vision-card">
          <div className="vision-icon">◎</div>

          <div>
            <h2>Our Vision</h2>
            <p>
              To be a leading student community at Gokaraju
              Rangaraju Institute of Engineering and Technology
              that fosters cloud innovation, nurtures technical
              talent, and creates real-world impact through AWS.
            </p>
          </div>
        </article>

      </section>


      {/* ABOUT THE CLUB */}
      <section className="club-about">

        <div className="club-description">

          <p className="eyebrow">WHO WE ARE</p>

          <h2>
            About <span>the Club</span>
          </h2>

          <p>
            The AWS Student Builder Group at Gokaraju Rangaraju
            Institute of Engineering and Technology (GRIET),
            Hyderabad, is a student-driven technical community
            focused on promoting cloud computing, innovation,
            and emerging technologies. It provides a platform
            for students to explore AWS technologies and develop
            their technical skills.
          </p>

          <p>
            Through workshops, hands-on training, seminars,
            hackathons, and technical competitions, the club
            encourages students to gain practical experience,
            work on projects, improve problem-solving abilities,
            and collaborate with fellow learners.
          </p>

          <p>
            Our goal is to build a strong learning community
            that promotes creativity, teamwork, and continuous
            growth while preparing students for future
            opportunities in the technology industry.
          </p>

        </div>

      </section>


      {/* WHAT WE DO */}
      <section className="what-we-do">

        <div className="section-heading">
          <span>▱</span>
          <h2>What We Do</h2>
          <div className="heading-line"></div>
        </div>

        <div className="activities-grid">

          {activities.map((activity) => (
            <article
              className="activity-card"
              key={activity.title}
            >
              <div className="activity-icon">
                {activity.icon}
              </div>

              <h3>{activity.title}</h3>

              <p>{activity.description}</p>
            </article>
          ))}

        </div>

      </section>


      {/* CLUB LEADERSHIP */}
      <section className="leadership-section">

        <div className="section-heading">
          <span>♟</span>
          <h2>Club Leadership</h2>
          <div className="heading-line"></div>
        </div>

        <div className="leadership-grid">

          {leaders.map((leader) => (
            <article
              className="leader-card"
              key={leader.name}
            >

              <div className="leader-image-wrapper">
                <img
                  src={urls.href(leader.photo)}
                  alt=""
                  className="leader-photo"
                  loading="lazy"
                />
              </div>

              <div className="leader-details">
                <h3>{leader.name}</h3>
                <p>{leader.role}</p>
              </div>

            </article>
          ))}

        </div>

      </section>


    </div>
  );
}
