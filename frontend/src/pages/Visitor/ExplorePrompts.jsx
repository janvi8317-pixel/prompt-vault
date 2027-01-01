
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import PromptCard from "../components/PromptCard";
import api from "../services/api";

function ExplorePrompts() {

  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const location = useLocation();

  const search = new URLSearchParams(location.search).get("search") || "";

  useEffect(() => {
    const getPrompts = async () => {
      try {
        const data = await api(
          `/prompts?search=${encodeURIComponent(search)}`
        );

        setPrompts(data.prompts || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getPrompts();
  }, [search]);

  if (loading) return <p>Loading prompts...</p>;

  return (
    <div>

      <h1>Explore Public Prompts</h1>

      {error && <p>{error}</p>}

      {prompts.length === 0 ? (
        <p>No prompts found.</p>
      ) : (
        prompts.map((prompt) => (
          <PromptCard
            key={prompt._id}
            prompt={prompt}
          />
        ))
      )}

    </div>
  );
}

export default ExplorePrompts;
