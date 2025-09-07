import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // email validation
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const service = formData.service.trim();

    // validation
    if (!name || !email || !service) {
      setStatus({
        type: "error",
        message: "⚠️ Please fill in all required fields.",
      });
      return;
    }
    if (!validateEmail(email)) {
      setStatus({
        type: "error",
        message: "⚠️ Please enter a valid email address.",
      });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch("http://127.0.0.1:8000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: phone || "N/A",
          message: `Service: ${service}\n\n${formData.message}`,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({
          type: "success",
          message: `✅ Thank you, ${name}! Your enquiry for ${service} was submitted successfully. (ID: ${data.id})`,
        });
        setFormData({ name: "", email: "", phone: "", service: "", message: "" });

        // auto clear after 5 sec
        setTimeout(() => setStatus({ type: "", message: "" }), 5000);
      } else {
        setStatus({
          type: "error",
          message: "❌ " + (data.detail || "Something went wrong."),
        });
      }
    } catch (err) {
      setStatus({ type: "error", message: "⚠️ Server error: " + err.message });
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-title">
          <h2>Get in Touch</h2>
          <p>We’d love to hear from you! Reach us via form or directly below.</p>
        </div>

        <div className="contact-content" style={{ display: "flex", gap: "40px" }}>
          {/* Contact Info Section */}
          <div className="contact-info" style={{ flex: "1" }}>
            <h3>Our Office</h3>
            <p>📍 123 Tech Street, New Delhi, India</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ support@zevora.com</p>
            <p>🕒 Mon - Fri: 9:00 AM - 6:00 PM</p>
          </div>

          {/* Contact Form */}
          <div className="contact-form" style={{ flex: "2" }}>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name*</label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email*</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Optional"
                />
              </div>

              <div className="form-group">
                <label htmlFor="service">Service Interested*</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Cybersecurity Training">Cybersecurity Training</option>
                  <option value="Prompt Engineering">Prompt Engineering</option>
                  <option value="Cloud Computing">Cloud Computing</option>
                  <option value="Full Stack Development">Full Stack Development</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your learning goals..."
                ></textarea>
              </div>

              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </button>

              {status.message && (
                <div
                  className={
                    status.type === "success" ? "success-msg" : "error-msg"
                  }
                >
                  {status.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
