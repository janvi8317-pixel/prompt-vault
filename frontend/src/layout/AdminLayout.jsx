
import React from "react";
import { Link, Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div>

      <h2>Admin Panel</h2>

      <nav>
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/users">Manage Users</Link>
        <Link to="/admin/prompts">Manage Prompts</Link>
        <Link to="/admin/categories">Categories</Link>
        <Link to="/admin/tags">Tags</Link>
        <Link to="/admin/messages">Messages</Link>
        <Link to="/admin/reports">Reports</Link>
        <Link to="/admin/profile">Profile</Link>
      </nav>

      <main>
        <Outlet />
      </main>

    </div>
  );
}

export default AdminLayout;
