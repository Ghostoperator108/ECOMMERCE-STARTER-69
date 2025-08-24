import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import emailjs from "emailjs-com";

export default function Navbar({ cart }) {
  const [user, setUser] = useState(null);

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const login = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      console.log("User logged in:", user.displayName, user.email);

      // Send notification through EmailJS
      const templateParams = {
        to_name: "Admin", // your name or just "Admin"
        to_email: "your-email@example.com", // your email where you’ll get notification
        message: `${user.displayName} just logged in with ${user.email}`,
      };

      await emailjs.send(
        "your_service_id",    // replace with EmailJS Service ID
        "your_template_id",   // replace with EmailJS Template ID
        templateParams,
        "your_public_key"     // replace with EmailJS Public Key
      );

      console.log("Notification email sent ✅");
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  // LOGOUT
  const logout = async () => {
    try {
      await signOut(auth);
      console.log("User logged out ✅");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/">MyShop</Link>
      <div>
        {user ? (
          <>
            <span>{user.displayName}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <button onClick={login}>Login</button>
        )}
        <Link to="/cart">Cart ({cart.length})</Link>
      </div>
    </nav>
  );
}
