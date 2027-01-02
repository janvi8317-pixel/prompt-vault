import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { getAssetUrl } from "../../services/api";

function MyProfile() {
  const { user } = useAuth();

  if (!user) return <p>Please sign in to view your profile.</p>;

  return (
    <section>
      <h1>My Profile</h1>
      {user.profileImage && <img className="profile-image" src={getAssetUrl(user.profileImage)} alt={`${user.name}'s profile`} width="100" height="100" />}
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      {user.phone && <p>Phone: {user.phone}</p>}
      <Link to="/user/edit-profile">Edit Profile</Link>
    </section>
  );
}

export default MyProfile;
