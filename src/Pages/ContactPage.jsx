import React, { useState } from "react";
import emailjs from "emailjs-com";

export default function ContactPage() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleContact = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await emailjs.send(
        "service_c4p68ag",
        "template_214uijp",
        {
          user_name: e.target.name.value,
          user_email: e.target.email.value,
          message: e.target.message.value
        },
        "E8cAV9p-pSYDnM8kE"
      );
      setSent(true);
      e.target.reset();
    } catch (err) {
      alert("Error sending message: " + err.message);
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="contact-page">
        <h2>Message sent ✅</h2>
        <p>We’ll reply to your email soon.</p>
        <a href="/">Back to store</a>
      </div>
    );
  }

  return (
    <div className="contact-page">
      <h2>Contact us</h2>
      <form onSubmit={handleContact} style={{ display: "grid", gap: 10 }}>
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <textarea name="message" placeholder="Your message" rows={5} required />
        <button type="submit" disabled={sending}>
          {sending ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
