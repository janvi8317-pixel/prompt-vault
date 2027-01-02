
import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";


function Navbar() {
  const { user, logout } = useAuth();
  const workspace = user?.role === "admin" ? "/admin/dashboard" : "/user/dashboard";
  return (
    <nav className="navbar">

      <Link to="/" className="logo" aria-label="Prompt Vault home">Prompt<span>Vault</span></Link>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/categories">Categories</Link></li>
        <li><Link to="/explore">Explore Prompts</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <div className="nav-buttons">
        {user ? <>
          <Link to={workspace} className="login-btn">Workspace</Link>
          <button type="button" className="nav-logout" onClick={logout}>Log out</button>
        </> : <>
          <Link to="/login" className="login-btn">login</Link>
          <Link to="/register" className="register-btn">Register</Link>
        </>}
      </div>

    </nav>
  );
}

export default Navbar;
