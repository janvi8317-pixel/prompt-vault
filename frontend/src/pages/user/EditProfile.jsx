
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import useAuth from "../../hooks/useAuth";

function EditProfile() {
  const navigate = useNavigate();
  const { updateUser } = useAuth();

  const savedUser = JSON.parse(localStorage.getItem("user")) || {};

  const [name, setName] = useState(savedUser.name || "");
  const [email, setEmail] = useState(savedUser.email || "");
  const [profileImage, setProfileImage] = useState(null);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const body = new FormData();
      body.append("name", name);
      body.append("email", email);
      if (profileImage) body.append("profileImage", profileImage);
      const response = await api("/users/profile", { method: "PUT", data: body });
      updateUser({ ...savedUser, ...response.data.data });

      setMessage("Profile updated successfully!");

      navigate("/user/profile");

    } catch (error) {
      setMessage(error.message || "Profile update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-profile-page">

      <h1>Edit Profile</h1>
      <p>Update your personal information.</p>

      <form onSubmit={handleSubmit}>

        <div>
          <label>Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Profile Image</label>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setProfileImage(e.target.files?.[0] || null)}
          />
        </div>

        {savedUser.profileImage && (
          <div>
            <img
              src={`${import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, "") || "http://localhost:5000"}${savedUser.profileImage}`}
              alt="Profile Preview"
              width="100"
              height="100"
            />
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Update Profile"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/user/profile")}
        >
          Cancel
        </button>

      </form>

      {message && <p>{message}</p>}

    </div>
  );
}

export default EditProfile;
