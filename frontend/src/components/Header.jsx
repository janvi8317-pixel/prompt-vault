
import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">

      <div className="header-logo">
        <Link to="/">
          Prompt<span>Vault</span>
        </Link>
      </div>

      <div className="header-content">
        <h2>Welcome to PromptVault</h2>
        <p>
          Discover, Create and Share AI Prompts
        </p>
      </div>

      <div className="header-buttons">
        <Link to="/login">
          Login
        </Link>

        <Link to="/register">
          Register
        </Link>
      </div>

    </header>
  );
}

export default Header;
