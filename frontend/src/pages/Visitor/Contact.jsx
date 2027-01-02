
import React, { useState } from "react";
import api from "../../services/api";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await api.post("/contacts", form);

      setSuccess("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to send message."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="page-heading"><span className="eyebrow">We’re here to help</span><h1>Get in touch</h1><p>Send a note and we’ll get back to you as soon as we can.</p></div>

      {error && <p className="form-error" role="alert">{error}</p>}
      {success && <p className="form-success" role="status">{success}</p>}

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-field"><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={handleChange} maxLength={100} required /></div>
        <div className="contact-field"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={handleChange} maxLength={254} required /></div>
        <div className="contact-field contact-field-full"><label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" placeholder="How can we help?" value={form.subject} onChange={handleChange} maxLength={160} required /></div>
        <div className="contact-field contact-field-full"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" placeholder="Tell us a little more..." value={form.message} onChange={handleChange} maxLength={2000} required /></div>

        <button type="submit" disabled={loading}>{loading ? "Sending..." : "Send Message"}</button>
      </form>
    </div>
  );
}

export default Contact;
