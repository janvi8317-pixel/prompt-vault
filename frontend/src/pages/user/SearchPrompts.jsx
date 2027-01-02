
import React, { useState } from "react";
import PromptCard from "../../components/PromptCard";
import api from "../../services/api";

function SearchPrompts() {

  const [search, setSearch] = useState("");
  const [prompts, setPrompts] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const response = await api(
        `/prompts/search?keyword=${encodeURIComponent(search)}`
      );

      setPrompts(response.data.data || []);

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>

      <h1>Search Prompts</h1>

      <form onSubmit={handleSearch}>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search prompts..."
        />

        <button type="submit">Search</button>

      </form>

      {prompts.map((prompt) => (
        <PromptCard key={prompt._id} prompt={prompt} />
      ))}

    </div>
  );
}

export default SearchPrompts;
