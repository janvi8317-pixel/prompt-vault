
import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function UserDashboard() {

  const { user } = useAuth();

  return (
    <div className="dashboard-welcome">
      <span className="eyebrow">Your workspace</span>
      <h1>Welcome back, {user?.name || "there"}.</h1>
      <p>Your prompt collection is ready when you are. What would you like to work on?</p>
      <div className="dashboard-actions">
        <Link to="/user/add-prompt"><span>＋</span><strong>Create a prompt</strong><small>Capture a new idea</small></Link>
        <Link to="/user/my-prompts"><span>▤</span><strong>My prompts</strong><small>Manage your collection</small></Link>
        <Link to="/user/favorites"><span>♡</span><strong>Favorites</strong><small>Return to saved prompts</small></Link>
        <Link to="/user/profile"><span>◉</span><strong>My profile</strong><small>Update your details</small></Link>
      </div>
    </div>
  );
}

export default UserDashboard;
