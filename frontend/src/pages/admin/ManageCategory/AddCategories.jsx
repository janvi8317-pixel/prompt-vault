
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../services/api";

function AddCategories() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api("/categories", {
        method: "POST",
        body: JSON.stringify({
          categoryName: name,
          description,
          image
        })
      });

      setMessage(response.data.message || "Category added successfully!");

      setTimeout(() => {
        navigate("/admin/categories");
      }, 1000);

    } catch (error) {
      setMessage(error.message || "Unable to add category");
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

        <button type="submit">
          Add Category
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
