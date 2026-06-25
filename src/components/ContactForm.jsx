import { useState } from "react";

// ContactForm.jsx — controlled form component used on the Contact page
// All fields are tracked in React state (controlled inputs).
function ContactForm() {
  // Form state — one object holds all field values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  // Tracks whether the form was submitted (to show a success message)
  const [submitted, setSubmitted] = useState(false);

  // Updates the correct field whenever the user types
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handles form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    console.log("Form submitted:", formData);
    setSubmitted(true);
    // Reset form fields
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="contact-form__wrapper">
      {submitted ? (
        // Success message shown after submission
        <div className="contact-form__success">
          <span className="contact-form__success-icon">✅</span>
          <h3>Message Sent Successfully!</h3>
          <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
          <button className="btn btn--primary" onClick={() => setSubmitted(false)}>
            Send Another Message
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          {/* Row 1: Name + Email */}
          <div className="contact-form__row">
            <div className="contact-form__field">
              <label className="contact-form__label" htmlFor="name">Full Name *</label>
              <input
                className="contact-form__input"
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__field">
              <label className="contact-form__label" htmlFor="email">Email Address *</label>
              <input
                className="contact-form__input"
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Row 2: Phone + Subject */}
          <div className="contact-form__row">
            <div className="contact-form__field">
              <label className="contact-form__label" htmlFor="phone">Phone Number</label>
              <input
                className="contact-form__input"
                type="tel"
                id="phone"
                name="phone"
                placeholder="+91 XXXXX XXXXX"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="contact-form__field">
              <label className="contact-form__label" htmlFor="subject">Subject *</label>
              <input
                className="contact-form__input"
                type="text"
                id="subject"
                name="subject"
                placeholder="Project Inquiry / Collaboration"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Message */}
          <div className="contact-form__field">
            <label className="contact-form__label" htmlFor="message">Your Message *</label>
            <textarea
              className="contact-form__textarea"
              id="message"
              name="message"
              rows="6"
              placeholder="Tell us about your project..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn--primary contact-form__submit">
            Send Message →
          </button>
        </form>
      )}
    </div>
  );
}

export default ContactForm;
