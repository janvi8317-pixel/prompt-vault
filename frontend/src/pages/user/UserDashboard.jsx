
import React from "react";
import { Link } from "react-router-dom";

function UserDashboard() {

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  return (
    <div>

      <h1>User Dashboard</h1>

      <h2>Welcome {user?.name || "User"}</h2>

      <p>Manage your prompts here.</p>

      <div>
        <Link to="/user/add-prompt">Add New Prompt</Link>
        <Link to="/user/my-prompts">My Prompts</Link>
        <Link to="/user/favorites">My Favorites</Link>
        <Link to="/user/profile">My Profile</Link>
      </div>

    </div>
  );
}

export default UserDashboard;
