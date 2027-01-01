
import React, { useState } from "react";

function MyProfile() {

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const [name, setName] = useState(user?.name || "");

  const updateProfile = () => {
    const updatedUser = {
      ...user,
      name
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    alert("Local profile updated. Connect profile API to save permanently.");
  };

  return (
    <div>

      <h1>My Profile</h1>

      <p>Email: {user?.email}</p>

      <label>Name</label>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={updateProfile}>
        Update Profile
      </button>

    </div>
  );
}

export default MyProfile;
