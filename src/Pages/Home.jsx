import React, { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard.jsx";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export default function Home({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const snapshot = await getDocs(collection(db, "products"));
      setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchProducts();
  }, []);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      {products.map(p => <ProductCard key={p.id} product={p} addToCart={addToCart} />)}
    </div>
  );
}
