import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getAssetUrl } from "../../services/api";

const categoryIcons = ["✦", "⌘", "◉", "✎", "◇", "↗", "◎", "✧"];

function Categories() {
  const [categories, setCategories] = useState([]);
  const [promptCounts, setPromptCounts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [countError, setCountError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      api.get("/categories?activeOnly=true"),
      api.get("/prompts/public"),
    ]).then(([categoryResult, promptResult]) => {
      if (!active) return;
      if (categoryResult.status === "fulfilled") {
        setCategories(categoryResult.value.data.data || []);
      } else {
        setError(categoryResult.reason.response?.data?.message || "Unable to load categories.");
      }
      if (promptResult.status === "fulfilled") {
        const counts = {};
        (promptResult.value.data.data || []).forEach((prompt) => {
          const id = prompt.categoryId?._id || prompt.categoryId;
          if (id) counts[id] = (counts[id] || 0) + 1;
        });
        setPromptCounts(counts);
      } else {
        setCountError("Prompt counts are temporarily unavailable.");
      }
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <div className="categories-page public-page-shell">
      <header className="page-heading public-page-heading">
        <span className="eyebrow">Browse by topic</span>
        <h1>Find your next idea by category.</h1>
        <p>Explore active Prompt Vault categories and jump straight into related public prompts.</p>
      </header>

      {error && <p className="form-error" role="alert">{error}</p>}
      {countError && <p className="inline-note" role="status">{countError}</p>}
      {loading && <p className="section-state" role="status">Loading categories from the library...</p>}
      {!loading && !error && categories.length === 0 && (
        <div className="public-empty-state"><span aria-hidden="true">◇</span><h2>No categories yet</h2><p>Categories will appear here as they are added to the Prompt Vault library.</p><Link className="btn" to="/explore">Browse all prompts</Link></div>
      )}

      {categories.length > 0 && <div className="category-grid category-page-grid">
        {categories.map((category, index) => {
          const count = promptCounts?.[category._id] ?? 0;
          return (
            <article className="category-card category-page-card" key={category._id}>
              <span className="category-page-visual">
                <span className="category-icon category-page-icon" aria-hidden="true" hidden={Boolean(category.image)}>{categoryIcons[index % categoryIcons.length]}</span>
                {category.image && <img src={getAssetUrl(category.image)} alt={`${category.categoryName} category`} onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.previousElementSibling.hidden = false; }} />}
              </span>
              <div className="category-card-copy">
                <span className="category-count">{promptCounts === null ? "Prompt count unavailable" : `${count} ${count === 1 ? "prompt" : "prompts"}`}</span>
                <h2>{category.categoryName}</h2>
                <p>{category.description || `Explore public prompts in ${category.categoryName}.`}</p>
              </div>
              <Link className="category-explore-btn" to={`/explore?categoryId=${encodeURIComponent(category._id)}`}>Explore category <span aria-hidden="true">→</span></Link>
            </article>
          );
        })}
      </div>}
    </div>
  );
}

export default Categories;
