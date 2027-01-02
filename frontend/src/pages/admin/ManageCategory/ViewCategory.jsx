
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getAssetUrl } from "../../../services/api";

function ViewCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    api.get("/categories")
      .then((response) => { if (active) setCategories(response.data.data || []); })
      .catch((error) => { if (active) setMessage(error.response?.data?.message || "Unable to load categories."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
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
        <div className="table-container"><table>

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
                        getAssetUrl(category.image)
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

        </table></div>
      )}
    </div>
  );
}

export default ViewCategories;
