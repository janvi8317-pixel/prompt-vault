
import React from "react";
import useAuth from "../../hooks/useAuth";

function AdminProfile() {
  const { user: admin } = useAuth();

  return (
    <div>

      <h1>Admin Profile</h1>

      <p>Name: {admin?.name || "Not available"}</p>

      <p>Email: {admin?.email || "Not available"}</p>

      <p>Role: {admin?.role}</p>

    </div>
  );
}

export default AdminProfile;
