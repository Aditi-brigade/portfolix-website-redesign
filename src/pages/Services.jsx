import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";

function Services() {
  const services = [
    {
      id: "web",
      icon: "🌐",
      title: "Web Development",
      headline: "Modern Websites & Web Applications",
      description:
        "From landing pages to full-scale web applications, we build fast, scalable, and responsive digital platforms. Our team leverages React, Next.js, Node.js, and MongoDB to create robust solutions tailored to your business goals.",
      features: [
        "Custom website design & development",
        "E-commerce platforms (Shopify, WooCommerce, custom)",
        "Progressive Web Apps (PWA)",
        "REST & GraphQL API development",
        "CMS integration (WordPress, Contentful, Strapi)",
        "Performance optimisation & SEO-ready structure",
      ],
      tags: ["React", "Next.js", "Node.js", "MongoDB", "MySQL", "Tailwind CSS"],
    },
    {
      id: "mobile",
      icon: "📱",
      title: "Mobile App Development",
      headline: "Cross-Platform & Native Apps",
      description:
        "We craft high-performance mobile apps for Android and iOS. Whether you need a cross-platform app using Flutter or React Native, or a fully native experience, our developers deliver smooth, intuitive, and scalable mobile solutions.",
      features: [
        "Cross-platform apps (Flutter / React Native)",
        "Native Android & iOS development",
        "UI/UX prototyping & testing",
        "Third-party API & payment integration",
        "Push notifications & offline functionality",
        "App Store & Play Store deployment support",
      ],
      tags: ["Flutter", "React Native", "Firebase", "Android", "iOS"],
    },
    {
      id: "ai",
      icon: "🤖",
      title: "AI & ML Solutions",
      headline: "Intelligent Automation & Smart Features",
      description:
        "Leverage the power of Artificial Intelligence and Machine Learning to automate processes, gain insights, and build intelligent features into your products. From chatbots to predictive analytics, we bring cutting-edge AI to your business.",
      features: [
        "Custom AI chatbot development",
        "Recommendation & personalisation engines",
        "Natural Language Processing (NLP) solutions",
        "Predictive analytics & data modelling",
        "Computer Vision integrations",
        "OpenAI / Gemini API integrations",
      ],
      tags: ["Python", "TensorFlow", "OpenAI", "LangChain", "Scikit-learn", "FastAPI"],
    },
    {
      id: "design",
      icon: "🎨",
      title: "UI/UX Design",
      headline: "Design That Delights and Converts",
      description:
        "Great design is more than aesthetics - it's about creating intuitive experiences that guide users naturally. Our design team delivers end-to-end UI/UX solutions, from research and wireframing to pixel-perfect prototypes and brand identity systems.",
      features: [
        "User research & persona mapping",
        "Wireframing & interactive prototypes",
        "Mobile & web app UI design",
        "Brand identity & style guide creation",
        "Design system & component library",
        "Usability testing & iteration",
      ],
      tags: ["Figma", "Adobe XD", "Illustrator", "Photoshop", "Webflow"],
    },
  ];

  return (
    <main className="services">
      <section className="page-header">
        <div className="page-header__container">
          <p className="section__eyebrow">What We Offer</p>
          <h1 className="page-header__title">Our Services</h1>
          <p className="page-header__subtitle">
            From concept to launch - we handle design, development, and everything in between.
          </p>
        </div>
      </section>

      <section className="services__overview services__overview--open">
        <div className="services__overview-container">
          <div className="services__card-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.headline}
                tags={service.tags}
              />
            ))}
          </div>
        </div>
      </section>

      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`service-detail ${index % 2 !== 0 ? "service-detail--alt" : ""}`}
        >
          <div className="service-detail__container">
            <div className="service-detail__text">
              <span className="service-detail__icon">{service.icon}</span>
              <h2 className="service-detail__title">{service.title}</h2>
              <h3 className="service-detail__headline">{service.headline}</h3>
              <p className="service-detail__description">{service.description}</p>

              <ul className="service-detail__features">
                {service.features.map((feature, i) => (
                  <li key={i} className="service-detail__feature">
                    <span className="service-detail__check">✔</span> {feature}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="btn btn--primary">
                Get Started →
              </Link>
            </div>

            <div className="service-detail__tags-panel">
              <h4 className="service-detail__tags-heading">Technologies We Use</h4>
              <div className="service-detail__tags">
                {service.tags.map((tag, i) => (
                  <span key={i} className="service-card__tag service-card__tag--lg">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="cta">
        <div className="cta__container">
          <h2 className="cta__title">Ready to Build Something Great?</h2>
          <p className="cta__subtitle">
            Tell us about your project and we'll get back to you with a customised plan.
          </p>
          <Link to="/contact" className="btn btn--primary">
            Contact Us Today
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Services;
