
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../services/api";

function ViewCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchCategories = async () => {
    try {
      const response = await api("/categories");
      setCategories(response.data.data || []);

    } catch (error) {
      setMessage(error.message || "Unable to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      await api(`/categories/${id}`, {
        method: "DELETE"
      });

      setCategories(
        categories.filter((category) => category._id !== id)
      );

      setMessage("Category deleted successfully!");

    } catch (error) {
      setMessage(error.message || "Unable to delete category");
    }
  };

  if (loading) {
    return <p>Loading categories...</p>;
  }

  return (
    <div>
      <h1>View All Categories</h1>

      <Link to="/admin/categories/add">
        Add New Category
      </Link>

      {message && <p>{message}</p>}

      {categories.length === 0 ? (
        <p>No categories found.</p>
      ) : (
        <table border="1" cellPadding="10">

          <thead>
            <tr>
              <th>No.</th>
              <th>Image</th>
              <th>Category Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category, index) => (
              <tr key={category._id}>

                <td>{index + 1}</td>

                <td>
                  {category.image ? (
                    <img
                      src={
                        category.image.startsWith("http")
                          ? category.image
                          : `${import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, "") || "http://localhost:5000"}${category.image}`
                      }
                      alt={category.categoryName}
                      width="60"
                      height="60"
                    />
                  ) : (
                    "No Image"
                  )}
                </td>

                <td>{category.categoryName}</td>

                <td>
                  {category.description || "No description"}
                </td>

                <td>
                  <Link
                    to={`/admin/categories/edit/${category._id}`}
                  >
                    Edit
                  </Link>

                  {" | "}

                  <button
                    onClick={() => handleDelete(category._id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      )}
    </div>
  );
}

export default ViewCategories;
