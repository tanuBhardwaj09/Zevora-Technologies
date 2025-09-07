import React, { useState } from "react";
import "./Form.css";

export default function Enquiry() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ loading: false, ok: null, error: "" });

  // handle change
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // email validation
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // handle submit
  const onSubmit = async (e) => {
    e.preventDefault();

    // basic validation
    if (!form.name || !form.email) {
      setStatus({ loading: false, ok: false, error: "⚠️ Name and Email are required." });
      return;
    }
    if (!validateEmail(form.email)) {
      setStatus({ loading: false, ok: false, error: "⚠️ Invalid email address." });
      return;
    }

    setStatus({ loading: true, ok: null, error: "" });

    try {
      const res = await fetch("http://127.0.0.1:8000/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ loading: false, ok: true, error: "" });
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus({
          loading: false,
          ok: false,
          error: "❌ " + (data.detail || "Something went wrong."),
        });
      }
    } catch (err) {
      setStatus({ loading: false, ok: false, error: "⚠️ " + err.message });
    }
  };

  return (
    <section style={{ maxWidth: 560, margin: "2rem auto" }}>
      <h2>Enquiry Form  </h2>
      <form onSubmit={onSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={onChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={onChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={onChange}
        />
        <input
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={onChange}
        />
        <textarea
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={onChange}
        />
        <button type="submit" disabled={status.loading}>
          {status.loading ? "Sending..." : "Send Enquiry"}
        </button>
      </form>

      {/* Success / Error Messages */}
      {status.ok && <p style={{ color: "green" }}>✅ Thanks! We’ll contact you shortly.</p>}
      {status.ok === false && <p style={{ color: "red" }}>{status.error}</p>}
    </section>
  );
}
