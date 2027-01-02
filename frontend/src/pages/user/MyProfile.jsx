import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function MyProfile() {
  const { user } = useAuth();

  if (!user) return <p>Please sign in to view your profile.</p>;

  return (
    <section>
      <h1>My Profile</h1>
      {user.profileImage && <img src={`${import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, "") || "http://localhost:5000"}${user.profileImage}`} alt="Profile" width="100" />}
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      {user.phone && <p>Phone: {user.phone}</p>}
      <Link to="/user/edit-profile">Edit Profile</Link>
    </section>
  );
}

export default MyProfile;
