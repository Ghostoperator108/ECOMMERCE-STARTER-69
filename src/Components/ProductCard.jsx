import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, addToCart }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "10px", margin: "10px", borderRadius: "10px", width: "200px" }}>
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} style={{ width: "100%" }} />
        <h3>{product.title}</h3>
      </Link>
      <p>₹{product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
