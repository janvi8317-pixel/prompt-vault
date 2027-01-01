
import React from "react";
import { Link } from "react-router-dom";

function Sidebar({ role }) {

  return (
    <aside>

      <h2>{role === "admin" ? "Admin Menu" : "User Menu"}</h2>

      {role === "admin" ? (
        <>
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/users">Users</Link>
          <Link to="/admin/prompts">Prompts</Link>
          <Link to="/admin/categories">Categories</Link>
          <Link to="/admin/tags">Tags</Link>
          <Link to="/admin/messages">Messages</Link>
          <Link to="/admin/reports">Reports</Link>
          <Link to="/admin/profile">Profile</Link>
        </>
      ) : (
        <>
          <Link to="/user/dashboard">Dashboard</Link>
          <Link to="/user/add-prompt">Add Prompt</Link>
          <Link to="/user/my-prompts">My Prompts</Link>
          <Link to="/user/favorites">Favorites</Link>
          <Link to="/user/profile">Profile</Link>
        </>
      )}

    </aside>
  );
}

export default Sidebar;
