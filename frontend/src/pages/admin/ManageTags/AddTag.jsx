
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../services/api";

function AddTags() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const response = await api("/tags", {
        method: "POST",
        body: JSON.stringify({
          tagName: name,
          description
        })
      });

      setMessage(response.data.message || "Tag added successfully!");

      setName("");
      setDescription("");

      setTimeout(() => {
        navigate("/admin/tags");
      }, 1000);

    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to add tag.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Add New Tag</h1>

      <form onSubmit={handleSubmit}>

        <div>
          <label>Tag Name</label>
          <input
            type="text"
            placeholder="Enter tag name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            placeholder="Enter tag description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button type="submit" disabled={submitting}>{submitting ? "Adding..." : "Add Tag"}</button>

        <button
          type="button"
          onClick={() => navigate("/admin/tags")}
        >
          Cancel
        </button>

      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default AddTags;
