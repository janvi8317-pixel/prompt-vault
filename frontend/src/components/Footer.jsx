
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div>
          <h2>PromptVault</h2>
          <p>
            Discover, Create and Share AI Prompts.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/explore">Explore Prompts</a>
          <a href="/contact">Contact</a>
        </div>

        <div>
          <h3>Follow Us</h3>
          <p>Instagram</p>
          <p>LinkedIn</p>
          <p>Facebook</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 PromptVault. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
