

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PromptCard from "../../components/PromptCard";
import api from "../../services/api";

function ExplorePrompts() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const location = useLocation();
  const search = new URLSearchParams(location.search).get("search") || "";

  useEffect(() => {
    const getPrompts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = search
          ? await api.get(`/prompts/search?keyword=${encodeURIComponent(search)}`)
          : await api.get("/prompts/public");

        setPrompts(response.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load prompts."
        );
      } finally {
        setLoading(false);
      }
    };

    getPrompts();
  }, [search]);

  if (loading) return <p>Loading prompts...</p>;

  return (
    <div>
      <div className="page-heading">
        <span className="eyebrow">Community library</span>
        <h1>Explore prompts</h1>
        <p>Find a prompt for the next thing you want to make.</p>
      </div>

      {error && <p>{error}</p>}

      {prompts.length === 0 ? (
        <p>No prompts found.</p>
      ) : (
        <div className="prompt-grid">{prompts.map((prompt) => (
          <PromptCard key={prompt._id} prompt={prompt} />
        ))}</div>
      )}
    </div>
  );
}

export default ExplorePrompts;
