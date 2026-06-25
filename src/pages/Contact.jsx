import ContactForm from "../components/ContactForm";

// Contact.jsx — Contact Us page
// Sections: Contact Info cards → Contact Form → Google Map

function Contact() {

  // Contact info items
  const contactInfo = [
    {
      icon: "📍",
      title: "Our Office",
      detail: "Ground Floor, KUBZ, 2115, Padamugal - Palachuvadu Rd, Satellite Twp, Padamughal, Kakkanad, Kerala 682037",
    },
    {
      icon: "📞",
      title: "Phone",
      detail: "+91 799 472 1792",
      link: "tel:+917994721792",
    },
    {
      icon: "✉️",
      title: "Email",
      detail: "portfolix.tech@gmail.com",
      link: "mailto:portfolix.tech@gmail.com",
    },
    {
      icon: "🕘",
      title: "Working Hours",
      detail: "Monday – Saturday: 9:00 AM – 6:00 PM IST",
    },
  ];

  return (
    <main className="contact">

      {/* ─── PAGE HEADER ─── */}
      <section className="page-header">
        <div className="page-header__container">
          <p className="section__eyebrow">Get In Touch</p>
          <h1 className="page-header__title">Contact Us</h1>
          <p className="page-header__subtitle">
            Have a project in mind? We'd love to hear from you. Reach out and let's create something amazing together.
          </p>
        </div>
      </section>

      {/* ─── CONTACT SECTION (Info + Form) ─── */}
      <section className="contact__main">
        <div className="contact__main-container">

          {/* LEFT: Contact Information */}
          <div className="contact__info">
            <h2 className="contact__info-title">Contact Information</h2>
            <p className="contact__info-subtitle">
              We're a team of passionate professionals ready to help you build your next big idea.
            </p>

            <div className="contact__info-cards">
              {contactInfo.map((item, index) => (
                <div key={index} className="contact__info-card">
                  <span className="contact__info-icon">{item.icon}</span>
                  <div className="contact__info-text">
                    <h4 className="contact__info-label">{item.title}</h4>
                    {item.link ? (
                      <a href={item.link} className="contact__info-detail contact__info-detail--link">
                        {item.detail}
                      </a>
                    ) : (
                      <p className="contact__info-detail">{item.detail}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="contact__form-wrapper">
            <h2 className="contact__form-title">Send Us a Message</h2>
            <p className="contact__form-subtitle">
              Fill in the form below and we'll get back to you within 24 hours.
            </p>
            {/* ContactForm handles its own state internally */}
            <ContactForm />
          </div>

        </div>
      </section>

      {/* ─── GOOGLE MAP INTEGRATION ─── */}
      <section className="contact__map">
        <div className="contact__map-container">
          <h2 className="section__title">Find Us Here</h2>
          <p className="section__subtitle">
            We're located at KUBZ, Kakkanad — Kerala's fastest-growing tech corridor.
          </p>

          {/* Google Maps embed — Kakkanad, Kerala */}
          <div className="contact__map-embed">
            <iframe
              title="Portfolix Tech Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.108437879374!2d76.34081367507744!3d10.007867690096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d8028000001%3A0x7a9b5b9d0e4f6c6a!2sKakkanad%2C%20Kochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Contact;
