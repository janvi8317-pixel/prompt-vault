
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../services/api";

function EditCtegories() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await api(`/categories/${id}`);
        const category = response.data.data;

        setName(category.categoryName || "");
        setDescription(category.description || "");
        setImage(category.image || "");

      } catch (error) {
        setMessage(error.message || "Unable to load category");
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api(`/categories/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          categoryName: name,
          description,
          image
        })
      });

      setMessage(response.data.message || "Category updated successfully!");

      setTimeout(() => {
        navigate("/admin/categories");
      }, 1000);

    } catch (error) {
      setMessage(error.message || "Unable to update category");
    }
  };

  if (loading) {
    return <p>Loading category...</p>;
  }

  return (
    <div>
      <h1>Edit Category</h1>

      <form onSubmit={handleSubmit}>

        <div>
          <label>Category Name</label>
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
            required
          />
        </div>

        <div>
          <label>Category Image URL</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </div>

        <button type="submit">
          Update Category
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

export default EditCtegories;
