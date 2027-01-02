
import React, { useEffect, useState } from "react";
import api from "../../services/api";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getCategories = async () => {
      try {
        const response = await api.get("/categories");

        setCategories(response.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load categories."
        );
      } finally {
        setLoading(false);
      }
    };

    getCategories();
  }, []);

  if (loading) return <p>Loading categories...</p>;

  return (
    <div>
      <div className="page-heading"><span className="eyebrow">Browse by topic</span><h1>Prompt categories</h1><p>Jump into a collection that matches what you’re working on.</p></div>

      {error && <p>{error}</p>}

      {categories.length === 0 ? (
        <p>No categories available.</p>
      ) : (
        <div className="category-grid">{categories.map((category) => (
          <div className="category-card" key={category._id}>
            {category.image && (
              <img
                src={`http://localhost:5000${category.image}`}
                alt={category.categoryName || "Category"}
                width="100"
              />
            )}

            <h3>{category.categoryName}</h3>
            <p>{category.description}</p>
          </div>
        ))}</div>
      )}
    </div>
  );
}

export default Categories;
