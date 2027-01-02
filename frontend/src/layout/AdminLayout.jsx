
import React from "react";
import { Link, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function AdminLayout() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  return (
    <div className="admin-layout">

      <header className="admin-header">
      <h2>Prompt Vault Admin</h2>

      <nav>
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/users">Manage Users</Link>
        <Link to="/admin/prompts">Manage Prompts</Link>
        <Link to="/admin/categories">Categories</Link>
        <Link to="/admin/tags">Tags</Link>
        <Link to="/admin/messages">Messages</Link>
        <Link to="/admin/profile">Profile</Link>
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
