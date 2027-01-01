
import React, { useEffect, useState } from "react";
import api from "../services/api";

function Categories() {

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCategories = async () => {
      try {
        const data = await api("/categories");
        setCategories(data.categories || []);
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };

    getCategories();
  }, []);

  if (loading) return <p>Loading categories...</p>;

  return (
    <div>

      <h1>Prompt Categories</h1>

      {categories.length === 0 ? (
        <p>No categories available.</p>
      ) : (
        categories.map((category) => (
          <div key={category._id}>

            {category.image && (
              <img
                src={`http://localhost:5000${category.image}`}
                alt={category.name}
                width="100"
              />
            )}

            <h3>{category.name}</h3>

            <p>{category.description}</p>

          </div>
        ))
      )}

    </div>
  );
}

export default Categories;
