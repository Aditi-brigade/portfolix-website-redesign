// About.jsx — the About Us page
// Sections: Company Overview → Mission → Vision → Team

function About() {

  // Team data — based on portfolix.tech
  const team = [
    {
      name: "Athul Anil",
      role: "CEO & Head of Design",
      bio: "Visionary leader with a passion for brand identity and creative direction. Athul drives Portfolix's design philosophy and overall company strategy.",
      emoji: "👨‍💼",
    },
    {
      name: "Fahad P M",
      role: "CTO & Frontend Developer",
      bio: "Full-stack wizard specialising in React and modern frontend architecture. Fahad leads the technical team and ensures every product is built to perfection.",
      emoji: "👨‍💻",
    },
    {
      name: "Tinu Rani A S",
      role: "COO & Operations Head",
      bio: "The engine behind smooth project delivery. Tinu manages operations, client relations, and ensures every deadline is met with precision.",
      emoji: "👩‍💼",
    },
    {
      name: "Parvathy M R",
      role: "Backend Developer",
      bio: "Backend specialist with expertise in Node.js, databases, and secure APIs. Parvathy powers the server-side logic of every Portfolix product.",
      emoji: "👩‍💻",
    },
  ];

  return (
    <main className="about">

      {/* ─── PAGE HEADER ─── */}
      <section className="page-header">
        <div className="page-header__container">
          <p className="section__eyebrow">Who We Are</p>
          <h1 className="page-header__title">About Portfolix Tech</h1>
          <p className="page-header__subtitle">
            A passionate team of designers, developers, and strategists — based in Kerala, building for the world.
          </p>
        </div>
      </section>

      {/* ─── 1. COMPANY OVERVIEW ─── */}
      <section className="about__overview">
        <div className="about__overview-container">

          {/* Text side */}
          <div className="about__overview-text">
            <p className="section__eyebrow">Our Story</p>
            <h2 className="section__title">Building the Digital Future from Kerala</h2>
            <p className="about__overview-body">
              Portfolix Tech is a full-service technology and design studio headquartered in Kakkanad, Kerala's
              emerging tech hub. We specialize in web development, mobile applications, AI-powered solutions,
              and brand design for startups, SMEs, and enterprises across India and beyond.
            </p>
            <p className="about__overview-body">
              Since our inception, we have delivered over <strong>150+ projects</strong> and partnered with{" "}
              <strong>50+ clients</strong> across Technology, Healthcare, Finance, and Education sectors.
              Our diverse, dynamic team of creatives turns bold ideas into stunning digital realities.
            </p>
            <div className="about__overview-badges">
              <span className="badge">🇮🇳 Based in Kerala</span>
              <span className="badge">🌍 Global Clients</span>
              <span className="badge">🏆 150+ Projects</span>
            </div>
          </div>

          {/* Stats side */}
          <div className="about__overview-stats">
            <div className="about__stat">
              <span className="about__stat-value">2022</span>
              <span className="about__stat-label">Year Founded</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-value">10+</span>
              <span className="about__stat-label">Team Members</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-value">50+</span>
              <span className="about__stat-label">Clients Served</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-value">3M+</span>
              <span className="about__stat-label">Impressions Generated</span>
            </div>
          </div>

        </div>
      </section>

      {/* ─── 2. MISSION ─── */}
      <section className="about__mission">
        <div className="about__mission-container">
          <div className="about__mission-card">
            <span className="about__mv-icon">🎯</span>
            <h2 className="about__mv-title">Our Mission</h2>
            <p className="about__mv-body">
              To empower businesses and entrepreneurs by building beautiful, functional, and intelligent digital
              products — delivering excellence on time, every time. We are committed to making world-class
              technology accessible to every business, big or small.
            </p>
          </div>

          {/* ─── 3. VISION ─── */}
          <div className="about__mission-card about__mission-card--vision">
            <span className="about__mv-icon">🌟</span>
            <h2 className="about__mv-title">Our Vision</h2>
            <p className="about__mv-body">
              To become South India's most trusted technology and creative studio — known not just for the
              products we build, but for the partnerships we nurture and the impact we create in the
              communities we serve.
            </p>
          </div>
        </div>
      </section>

      {/* ─── 4. TEAM SECTION ─── */}
      <section className="team">
        <div className="team__container">
          <p className="section__eyebrow">The People</p>
          <h2 className="section__title">Meet Our Team</h2>
          <p className="section__subtitle">
            A dedicated group of professionals committed to delivering high-quality work with attention to
            detail and a passion for continuous improvement.
          </p>

          <div className="team__grid">
            {team.map((member, index) => (
              <div key={index} className="team__card">
                {/* Avatar placeholder */}
                <div className="team__avatar">
                  <span className="team__avatar-emoji">{member.emoji}</span>
                </div>
                <h3 className="team__name">{member.name}</h3>
                <span className="team__role">{member.role}</span>
                <p className="team__bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}

export default About;
