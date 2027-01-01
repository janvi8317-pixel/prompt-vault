
import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Prompt<span>Vault</span>
      </div>

      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/explore">Explore Prompts</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>

      <div className="nav-buttons">
        <a href="/login" className="login-btn">
          Login
        </a>

        <a href="/register" className="register-btn">
          Register
        </a>
      </div>

    </nav>
  );
}

export default Navbar;
