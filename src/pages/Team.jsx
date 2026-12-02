import React from "react";

/* ---------- Data ---------- */
const groups = [
  {
    id: "leader",
    title: "Leader",
    icon: "crown",
    members: [
      {
        name: "Ch.Dinesh",
        role: "AWS Student Builder Group Leader",
        roleIcon: "crown",
        image: "/images/Dinesh.jpeg",
        linkedin: "https://www.linkedin.com/in/dinesh-cherukuri-54106a301",
      },
    ],
  },
  {
    id: "management",
    title: "Management Committee",
    icon: "users",
    members: [
      {
        name: "Rashmi",
        role: "Management Committee",
        roleIcon: "users",
        image: "/images/Rashmi.jpeg",
        linkedin: "https://www.linkedin.com/in/rashmi-m-879006350/",
      },
      {
        name: "Akhil Kethavath",
        role: "Management Committee",
        roleIcon: "users",
        image: "/images/Akhil.jpeg",
        linkedin: "https://www.linkedin.com/in/akhil-kethavath-19628b354/",
      },
      {
        name: "Ronald Jose Augustine",
        role: "Management Committee",
        roleIcon: "users",
        image: "/images/Ronald.jpeg",
        linkedin: "https://www.linkedin.com/in/mallapuronaldjoseaugustine",
      },
    ],
  },
  {
    id: "leads",
    title: "Leads",
    icon: "layers",
    members: [
      {
        name: "M. S. Sai Gokul",
        role: "Marketing & PR Lead",
        roleIcon: "mega",
        image: "/images/Gokul.jpeg",
        linkedin: "https://www.linkedin.com/in/m-s-sai-gokul-2038a7356",
      },
      {
        name: "Saketh Nayakam",
        role: "Logistics Lead",
        roleIcon: "box",
        image: "/images/Saketh.jpeg",
        linkedin: "https://www.linkedin.com/in/saketh-nayakam/",
      },
      {
        name: "Hima Charan",
        role: "Event Management Lead",
        roleIcon: "cal",
        image: "/images/Hima.jpeg",
        linkedin: "https://www.linkedin.com/in/himacharan24k",
      },
      {
        name: "Rohan Sai",
        role: "Design Lead",
        roleIcon: "pen",
        image: "/images/Rohan.jpeg",
        linkedin: "https://www.linkedin.com/in/rohansai200",
      },
      {
        name: "Mahathi Sabbani",
        role: "Technical Lead",
        roleIcon: "code",
        image: "/images/Mahathi.jpeg",
        linkedin: "https://www.linkedin.com/in/mahathi-sabbani-932982317/",
      },
      {
        name: "Hasmitha Kotha",
        role: "Documentation Lead",
        roleIcon: "doc",
        image: "/images/Hasmitha.jpeg",
        linkedin: "https://www.linkedin.com/in/hasmitha-kotha",
      },
    ],
  },
];

const filters = [{ id: "all", label: "All Members" }].concat(
  groups.map((g) => ({ id: g.id, label: g.title }))
);

/* ---------- Icons (inline SVG paths) ---------- */
const ICONS = {
  crown: ["M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"],
  users: [
    "M9 4.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 1 0 0-6.4z",
    "M17 6.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 1 0 0-5.2z",
    "M3 19c0-3.2 2.7-5.2 6-5.2s6 2 6 5.2",
    "M15.5 14.2c3 0 5.5 1.7 5.5 4.8",
  ],
  layers: ["M12 3l9 5-9 5-9-5z", "M3 12.5l9 5 9-5", "M3 17l9 5 9-5"],
  code: ["M8 7l-5 5 5 5", "M16 7l5 5-5 5", "M14 4l-4 16"],
  cal: ["M4 6h16v14H4z", "M4 10.5h16", "M8 3v4", "M16 3v4"],
  mega: [
    "M3 10v4l12 5V5z",
    "M15 8.5c3 .8 4.5 2 4.5 3.5S18 14.7 15 15.5",
    "M6 14l1.5 5",
  ],
  box: ["M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z", "M3 7.5l9 4.5 9-4.5", "M12 12v9"],
  pen: ["M4 20l1-4.5L16.5 4 20 7.5 8.5 19z", "M14 6.5l3.5 3.5"],
  doc: ["M6 3h8l4 4v14H6z", "M14 3v4h4", "M9 12h6", "M9 16h6"],
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {(ICONS[name] || []).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

function initials(name) {
  return name
    .replace(/[^A-Za-z ]/g, " ")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function MemberCard({ member }) {
  return (
    <article className="aws-card">
      <div className="aws-ph">
        <span className="aws-ph-fallback">{initials(member.name)}</span>
        {member.image && <img src={member.image} alt="" />}
      </div>

      <h3>{member.name}</h3>

      <span className="aws-role">
        <Icon name={member.roleIcon} />
        {member.role}
      </span>

      {member.linkedin && (
        <div className="aws-soc">
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
          >
            in
          </a>
        </div>
      )}
    </article>
  );
}

function Group({ group }) {
  return (
    <section
      id={`aws-section-${group.id}`}
      className="aws-group"
      data-group={group.id}
    >
      <div className="aws-gh">
        <Icon name={group.icon} />
        <h2>{group.title}</h2>
        <i />
      </div>
      <div className="aws-grid">
        {group.members.map((m) => (
          <MemberCard key={m.name} member={m} />
        ))}
      </div>
    </section>
  );
}

export default function Team({ urls }) {
  return (
    <div id="aws-team-page" className="aws-team-page">
      <svg className="aws-cloud" viewBox="0 0 220 120" aria-hidden="true">
        <path d="M40 112h130a34 34 0 0 0 4-68 44 44 0 0 0-84-12A40 40 0 0 0 40 112z" />
      </svg>
      <div className="aws-dots aws-dots-1" aria-hidden="true" />
      <div className="aws-dots aws-dots-2" aria-hidden="true" />
      <svg className="aws-sparks" viewBox="0 0 60 50" aria-hidden="true">
        <path d="M8 18l6 18M28 8l-4 28M54 26L38 38" />
      </svg>
      <div className="aws-tri aws-tri-r" aria-hidden="true" />
      <div className="aws-tri aws-tri-l" aria-hidden="true" />

      <div className="aws-inner">
        <header className="aws-head">
          <h1>
            Meet the <span>Builders</span>
          </h1>
          <p>
            A passionate team of students building, learning, and growing the
            AWS community at GRIET.
          </p>
        </header>

        {/* Plain links: no JavaScript needed (your site blocks scripts on this page) */}
        <nav className="aws-pills" aria-label="Jump to team section">
          {filters.map((f) => (
            <a
              key={f.id}
              className="aws-pill"
              data-filter={f.id}
              href={f.id === "all" ? "#aws-team-page" : `#aws-section-${f.id}`}
            >
              {f.label}
            </a>
          ))}
        </nav>

       {groups.map((g) => (
  <Group
    key={g.id}
    group={{
      ...g,
      members: g.members.map((m) => ({
        ...m,
        image: urls.href(m.image),
      })),
    }}
  />
))}
      </div>
    </div>
  );
}