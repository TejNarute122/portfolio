import React, { useState } from "react";
import "./contact.css";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        alert("Message sent!");
        setForm({ name: "", email: "", message: "" });
      } else {
        alert("Failed to send.");
      }
    } catch {
      alert("Error sending message.");
    }
  };

  return (
    <section id="contact" className="contact">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2 className="contact-title">Contact Us</h2>
        <div className="contact-field">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div className="contact-field">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="contact-field">
          <label>Message</label>
          <textarea
            name="message"
            placeholder="Your Message"
            required
            value={form.message}
            onChange={handleChange}
          ></textarea>
        </div>
        <button type="submit" className="contact-btn">Send Message</button>
        <div className="contact-info">
          <p>Feel free to reach out for any inquiries or feedback!</p>
          {status && <p>{status}</p>}
        </div>
      </form>
    </section>
  );
};

export default Contact;