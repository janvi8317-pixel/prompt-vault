
import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();
  return (
    <div className="admin-layout">

      <header className={`admin-header${menuOpen ? " menu-open" : ""}`}>
      <h2>Prompt Vault Admin</h2>
      <button className="layout-nav-toggle" type="button" aria-label={menuOpen ? "Close admin navigation" : "Open admin navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>

      <nav onClick={(event) => { if (event.target.closest("a")) setMenuOpen(false); }}>
        <NavLink end to="/">Home</NavLink>
        <NavLink to="/admin/dashboard">Admin Dashboard</NavLink>
        <NavLink to="/admin/users">Manage Users</NavLink>
        <NavLink to="/admin/prompts">Manage Prompts</NavLink>
        <NavLink to="/admin/categories">Manage Categories</NavLink>
        <NavLink to="/admin/tags">Manage Tags</NavLink>
        <NavLink to="/admin/messages">Messages</NavLink>
        <NavLink to="/admin/profile">Profile</NavLink>
        <NavLink to="/contact">Contact Us</NavLink>
        <button type="button" className="admin-logout" onClick={() => { logout(); navigate("/login"); }}>Log out</button>
      </nav>
      </header>

      <main className="admin-main">
        <Outlet />
      </main>

    </div>
  );
}

export default AdminLayout;
