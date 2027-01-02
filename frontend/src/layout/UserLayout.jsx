
import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function UserLayout() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="user-layout">

      {/* Sidebar */}
      <aside className="user-sidebar">

        <h2>PromptVault</h2>

        <nav>
          <ul>
            <li>
              <Link to="/user/dashboard">Dashboard</Link>
            </li>

            <li>
              <Link to="/user/add-prompt">Add Prompt</Link>
            </li>

            <li>
              <Link to="/user/my-prompts">My Prompts</Link>
            </li>

            <li>
              <Link to="/user/favorites">Favorites</Link>
            </li>

            <li>
              <Link to="/user/search">Search Prompts</Link>
            </li>

            <li>
              <Link to="/user/profile">My Profile</Link>
            </li>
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
