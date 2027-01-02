
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../services/api";

function EditTags() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchTag = async () => {
      try {
        const response = await api(`/tags/${id}`);
        const tag = response.data.data;

        setName(tag.tagName || "");
        setDescription(tag.description || "");

      } catch (error) {
        setMessage(error.response?.data?.message || "Unable to load tag.");
      } finally {
        setLoading(false);
      }
    };

    fetchTag();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const response = await api(`/tags/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          tagName: name,
          description
        })
      });

      setMessage(response.data.message || "Tag updated successfully!");

      setTimeout(() => {
        navigate("/admin/tags");
      }, 1000);

    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to update tag.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p>Loading tag...</p>;
  }

  return (
    <div>
      <h1>Edit Tag</h1>

      <form onSubmit={handleSubmit}>

        <div>
          <label>Tag Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Update Tag"}</button>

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

export default EditTags;
