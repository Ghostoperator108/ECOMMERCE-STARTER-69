import React from "react";
import { Link } from "react-router-dom";

export default function CartPage({ cart, removeFromCart }) {
  if (cart.length === 0) return <p>Your cart is empty. <Link to="/">Go shopping</Link></p>;

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto" }}>
      {cart.map((p, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px", borderBottom: "1px solid #ccc" }}>
          <span>{p.title} - ₹{p.price}</span>
          <button onClick={() => removeFromCart(p.id)}>Remove</button>
        </div>
      ))}
      <Link to="/checkout"><button style={{ marginTop: "20px" }}>Proceed to Checkout</button></Link>
    </div>
  );
}
