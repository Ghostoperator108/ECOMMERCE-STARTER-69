import React, { useState } from "react";
import emailjs from "emailjs-com";

export default function CheckoutPage({ cart }) {
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const subtotal = cart.reduce((sum, p) => sum + (Number(p.price) || 0), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await emailjs.send(
        "service_c4p68ag",
        "template_214uijp",
        {
          user_name: e.target.name.value,
          user_email: e.target.email.value,
          order_items: cart.map(p => `${p.title} x1`).join(", "),
          order_total: `₹${subtotal.toFixed(2)}`
        },
        "E8cAV9p-pSYDnM8kE"
      );
      setSuccess(true);
    } catch (err) {
      alert("Error sending order: " + err.message);
    } finally {
      setSending(false);
    }
  };

  if (cart.length === 0 && !success) {
    return <p>Your cart is empty. <a href="/">Go shopping</a></p>;
  }

  if (success) {
    return (
      <div style={{ maxWidth: 600, margin: "20px auto" }}>
        <h2>Order placed 🎉</h2>
        <p>You’ll get an email confirmation shortly.</p>
        <a href="/">Back to store</a>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h2>Checkout</h2>
      <p>Subtotal: <strong>₹{subtotal.toFixed(2)}</strong></p>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
        <input name="name" placeholder="Full name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="address" placeholder="Address" required />
        <button type="submit" disabled={sending}>
          {sending ? "Placing order..." : "Place order"}
        </button>
      </form>
    </div>
  );
}
