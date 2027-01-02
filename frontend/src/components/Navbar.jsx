
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import useAuth from "../hooks/useAuth";


function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const hasWorkspace = user?.role === "admin" || user?.role === "user";
  const workspace = user?.role === "admin" ? "/admin/dashboard" : "/user/dashboard";
  return (
    <nav className={`navbar${menuOpen ? " menu-open" : ""}`}>

      <Link to="/" className="logo" aria-label="Prompt Vault home">Prompt<span>Vault</span></Link>

      <button className="nav-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
      <ul className="nav-links">
        <li><NavLink end to="/" onClick={() => setMenuOpen(false)}>Home</NavLink></li>
        <li><NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink></li>
        <li><NavLink to="/categories" onClick={() => setMenuOpen(false)}>Categories</NavLink></li>
        <li><NavLink to="/explore" onClick={() => setMenuOpen(false)}>Explore Prompts</NavLink></li>
        <li><NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</NavLink></li>
      </ul>

      <div className="nav-buttons">
        {user ? <>
          {hasWorkspace && <Link to={workspace} className="login-btn" onClick={() => setMenuOpen(false)}>Workspace</Link>}
          <button type="button" className="nav-logout" onClick={() => { logout(); setMenuOpen(false); }}>Log out</button>
        </> : <>
          <Link to="/login" className="login-btn" onClick={() => setMenuOpen(false)}>Login</Link>
          <Link to="/register" className="register-btn" onClick={() => setMenuOpen(false)}>Register</Link>
        </>}
      </div>

    </nav>
  );
}

export default Navbar;
