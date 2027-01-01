
import React from "react";

function AdminProfile() {

  const admin = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  return (
    <div>

      <h1>Admin Profile</h1>

      <p>Name: {admin?.name}</p>

      <p>Email: {admin?.email}</p>

      <p>Role: {admin?.role}</p>

    </div>
  );
}

export default AdminProfile;
