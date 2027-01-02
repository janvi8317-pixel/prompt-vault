
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchBar.css";

function SearchBar() {

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    navigate(`/explore?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>

      <input
        type="text"
        aria-label="Search public prompts"
        placeholder="Search AI prompts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button type="submit">
        Search prompts
      </button>

    </form>
  );
}

export default SearchBar;
