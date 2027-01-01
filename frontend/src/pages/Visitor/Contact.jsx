
import React, { useState } from "react";
import api from "../services/api";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api("/contact", {
        method: "POST",
        body: JSON.stringify(form)
      });

      alert("Message Sent Successfully!");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>

      <h1>Contact Us</h1>

      <p>Have any questions? Contact us.</p>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Send Message
        </button>

      </form>

    </div>
  );
}

export default Contact;
