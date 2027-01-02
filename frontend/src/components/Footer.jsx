import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <Link to="/" className="logo footer-logo">Prompt<span>Vault</span></Link>
          <p>A home for prompts that make good ideas easier to bring to life.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/explore">Prompt library</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Your workspace</h3>
          <Link to="/login">Sign in</Link>
          <Link to="/register">Create an account</Link>
        </div>
      </div>
      <div className="footer-bottom"><p>© 2027 PromptVault. All rights reserved.</p></div>
    </footer>
  );
}

export default Footer;
