
import React, { useState } from "react";
import PromptCard from "../../components/PromptCard";
import api from "../../services/api";

function SearchPrompts() {

  const [search, setSearch] = useState("");
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const response = await api(
        `/prompts/search?keyword=${encodeURIComponent(search)}`
      );

      setPrompts(response.data.data || []);

    } catch (error) {
      setError(error.response?.data?.message || "Unable to search prompts.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

      <h1>Search Prompts</h1>
      {error && <p role="alert">{error}</p>}

      <form onSubmit={handleSearch}>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search prompts..."
        />

        <button type="submit">Search</button>

      </form>

      {loading ? <p>Searching prompts...</p> : prompts.map((prompt) => (
        <PromptCard key={prompt._id} prompt={prompt} />
      ))}
      {!loading && searched && !error && prompts.length === 0 && <p>No prompts found.</p>}

    </div>
  );
}

export default SearchPrompts;
