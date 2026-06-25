import { Link } from "react-router-dom";
import { useState } from "react";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import Folder from "../components/Folder";
import "./Home.css";

// Home.jsx — the landing page of Portfolix Tech
// Sections: Hero → Highlights → Services Preview → Why Choose Us → CTA
function Home() {
  const [isCoreFolderOpen, setIsCoreFolderOpen] = useState(false);

  // Company highlight stats
  const highlights = [
    { value: "150+", label: "Projects Completed", icon: "🏆" },
    { value: "50+",  label: "Happy Clients",       icon: "🤝" },
    { value: "10+",  label: "Team Members",        icon: "👥" },
    { value: "3M+",  label: "Impressions Generated", icon: "📈" },
  ];

  // Preview of services (full list is on Services page)
  const servicesPreview = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="#8B1028" strokeWidth="1.4" fill="none" />
          <path d="M2 12h20" stroke="#8B1028" strokeWidth="1" strokeLinecap="round" />
        </svg>
      ),
      title: "Web Development",
      description:
        "Modern, responsive websites and web applications built with the latest tech stacks — React, Node.js, and more.",
      tags: ["React", "Node.js", "MongoDB"],
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <rect x="7" y="3" width="10" height="18" rx="2" stroke="#8B1028" strokeWidth="1.4" fill="none" />
        </svg>
      ),
      title: "Mobile App Development",
      description:
        "Cross-platform and native apps for iOS & Android that deliver smooth user experiences and real business value.",
      tags: ["Flutter", "React Native"],
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M12 3c2 0 4 1.5 4 4s-2 4-4 4-4-1.5-4-4 2-4 4-4z" stroke="#8B1028" strokeWidth="1.2" fill="none" />
          <path d="M8 14c1.5 1 3.5 1 5 0" stroke="#8B1028" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      ),
      title: "AI & ML Solutions",
      description:
        "Smart integrations powered by AI — chatbots, recommendation engines, and intelligent automation for your business.",
      tags: ["Python", "TensorFlow", "OpenAI"],
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M4 12a8 8 0 0016 0c0-1.6-.5-2.9-1.3-4.1C17 5.2 15.2 4 12 4 8.8 4 7 5.2 5.3 7.9 4.5 9.1 4 10.4 4 12z" stroke="#8B1028" strokeWidth="1.2" fill="none" />
        </svg>
      ),
      title: "UI/UX Design",
      description:
        "User-centred design that combines beautiful aesthetics with intuitive interaction — from wireframes to polished prototypes.",
      tags: ["Figma", "Adobe XD"],
    },
  ];

  const folderItems = servicesPreview.slice(0, 3).map((service) => (
    <div className="home-folder-card" key={service.title}>
      <span className="home-folder-card__icon">{service.icon}</span>
      <span className="home-folder-card__title">{service.title}</span>
    </div>
  ));

  // Reasons to choose Portfolix
  const reasons = [
    { icon: "⚡", title: "Deliver On Time", description: "We respect deadlines. Every project is planned, tracked, and shipped on schedule without compromising quality." },
    { icon: "🔒", title: "Secure by Design", description: "Security is baked in from day one — encrypted data, secure APIs, and best-practice authentication." },
    { icon: "🔧", title: "Flexible Engagement", description: "Whether you need a one-off project or a long-term tech partner, we adapt to your needs and budget." },
    { icon: "💰", title: "Transparent Pricing", description: "No hidden fees. Clear milestones, honest quotes, and value for every rupee you invest." },
  ];

  return (
    <main className="home">

      {/* ─── 1. HERO SECTION ─── */}
      <Hero
        title="Creativity In Our Bloodline"
        subtitle="We are the architects of brand strategy — crafting digital identities, stunning applications, and immersive websites that resonate with your audience."
        ctaText="Get a Free Quote"
        ctaLink="/contact"
        secondaryText="Explore Services"
        secondaryLink="/services"
      />

      {/* ─── 2. COMPANY HIGHLIGHTS ─── */}
      <section className="highlights">
        <div className="highlights__container">
          <p className="section__eyebrow">Our Impact</p>
          <h2 className="section__title">Numbers That Speak For Themselves</h2>
          <p className="section__subtitle">
            Since our inception, Portfolix Tech has passionately brought ideas to life across industries.
          </p>

          <div className="highlights__grid">
            {highlights.map((item, index) => (
              <div key={index} className="highlights__card">
                <span className="highlights__icon">{item.icon}</span>
                <span className="highlights__value">{item.value}</span>
                <span className="highlights__label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. SERVICES PREVIEW ─── */}
      <section className="services-preview">
        <div className="services-preview__container">
          <p className="section__eyebrow">What We Do</p>
          <h2 className="section__title">Our Core Services</h2>
          <p className="section__subtitle">
            We specialise in creating eye-catching visuals, modern web platforms, intelligent apps, and immersive digital experiences.
          </p>

          <div className="services-preview__folder-stage">
            <Folder
              className="services-preview__folder"
              size={1.65}
              color="#d4af37"
              items={folderItems}
              onToggle={setIsCoreFolderOpen}
            />
          </div>

          <div className={`services-preview__grid ${isCoreFolderOpen ? "services-preview__grid--open" : ""}`}>
            {servicesPreview.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                tags={service.tags}
              />
            ))}
          </div>

          <div className="services-preview__action">
            <Link to="/services" className="btn btn--outline">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 4. WHY CHOOSE PORTFOLIX ─── */}
      <section className="why-us">
        <div className="why-us__container">
          <p className="section__eyebrow">Why Portfolix</p>
          <h2 className="section__title">Excellence Redefined</h2>
          <p className="section__subtitle">
            We deliver tailored IT solutions that put your success at the centre of everything we do.
          </p>

          <div className="why-us__grid">
            {reasons.map((reason, index) => (
              <div key={index} className="why-us__card">
                <span className="why-us__icon">{reason.icon}</span>
                <h3 className="why-us__card-title">{reason.title}</h3>
                <p className="why-us__card-description">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. CALL TO ACTION ─── */}
      <section className="cta">
        <div className="cta__container">
          <h2 className="cta__title">Have a Project in Mind?</h2>
          <p className="cta__subtitle">
            Let's turn your vision into a reality. Our team is ready to help you build something amazing.
          </p>
          <div className="cta__actions">
            <Link to="/contact" className="btn btn--primary">
              Start Your Project
            </Link>
            <Link to="/about" className="btn btn--light">
              Meet the Team
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;
