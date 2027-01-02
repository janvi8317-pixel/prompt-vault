
import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function UserLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="user-layout">

      {/* Sidebar */}
      <aside className={`user-sidebar${menuOpen ? " menu-open" : ""}`}>

        <div className="user-sidebar-heading">
          <h2>PromptVault</h2>
          <button className="layout-nav-toggle" type="button" aria-label={menuOpen ? "Close user navigation" : "Open user navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
        </div>

        <nav>
          <ul onClick={(event) => { if (event.target.closest("a")) setMenuOpen(false); }}>
            <li><NavLink end to="/">Home</NavLink></li>
            <li><NavLink to="/explore">Explore Prompts</NavLink></li>
            <li><NavLink to="/categories">Categories</NavLink></li>
            <li>
              <NavLink to="/user/dashboard">Dashboard</NavLink>
            </li>

            <li>
              <NavLink to="/user/add-prompt">Add Prompt</NavLink>
            </li>
            <li><NavLink to="/share-prompt">Share Prompt</NavLink></li>

            <li>
              <NavLink to="/user/my-prompts">My Prompts</NavLink>
            </li>

            <li>
              <NavLink to="/user/favorites">Favorites</NavLink>
            </li>

            <li>
              <NavLink to="/user/search">Search Prompts</NavLink>
            </li>

            <li>
              <NavLink to="/user/profile">Profile</NavLink>
            </li>
            <li><NavLink to="/contact">Contact Us</NavLink></li>
          </ul>
        </nav>

        <button onClick={handleLogout}>
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="user-main-content">

        <header className="user-header">
          <h2>User Panel</h2>
          <p>Welcome to PromptVault</p>
        </header>

        <div className="user-page-content">
          <Outlet />
        </div>

      </main>

    </div>
  );
}

export default UserLayout;
