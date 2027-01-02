
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../services/api";

function AddCategories() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const body = imageFile ? new FormData() : { categoryName: name, description, image };
      if (imageFile) {
        body.append("categoryName", name);
        body.append("description", description);
        body.append("image", imageFile);
      }
      const response = await api("/categories", {
        method: "POST",
        data: body
      });

      setMessage(response.data.message || "Category added successfully!");

      setTimeout(() => {
        navigate("/admin/categories");
      }, 1000);

    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to add category.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>Add New Category</h1>

      <form onSubmit={handleSubmit}>

        <div>
          <label>Category Name</label>
          <input
            type="text"
            placeholder="Enter category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            placeholder="Enter category description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Category Image URL</label>
          <input
            type="text"
            placeholder="Enter image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </div>

        <div>
          <label>Or upload an image</label>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setImageFile(event.target.files?.[0] || null)} />
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Adding..." : "Add Category"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/admin/categories")}
        >
          Cancel
        </button>

      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default AddCategories;
