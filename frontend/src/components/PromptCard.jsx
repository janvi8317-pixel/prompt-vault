import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import useAuth from "../hooks/useAuth";

function PromptCard({ prompt = {} }) {
  const [message, setMessage] = useState("");
  const [savingFavorite, setSavingFavorite] = useState(false);
  const { user } = useAuth();
  const categoryName = prompt.categoryId?.categoryName || "Community prompt";
  const tags = prompt.tags || [];

  const handleCopy = async () => {
    const text = prompt.promptText?.trim();
    if (!text) {
      setMessage("This prompt does not have copyable text yet.");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Prompt copied to clipboard.");
    } catch {
      setMessage("Clipboard access is unavailable in this browser.");
    }
  };

  const addFavorite = async () => {
    setSavingFavorite(true);
    setMessage("");
    try {
      await api.post("/favorites", { promptId: prompt._id });
      setMessage("Added to favorites.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to add favorite.");
    } finally {
      setSavingFavorite(false);
    }
  };

  return (
    <article className="prompt-card">
      <div className="prompt-card-meta"><span>{categoryName}</span>{prompt.isFeatured && <span className="featured-badge">Featured</span>}</div>
      <h3>{prompt.title || "Untitled Prompt"}</h3>
      <p>{prompt.description || "No description available."}</p>
      {prompt.promptText && <p className="prompt-preview">{prompt.promptText.length > 190 ? `${prompt.promptText.slice(0, 190).trimEnd()}…` : prompt.promptText}</p>}

      {tags.length > 0 && <div className="prompt-card-tags" aria-label="Prompt tags">
        {tags.map((tag, index) => <span key={tag?._id || `${tag}-${index}`}>{typeof tag === "object" ? tag.tagName : tag}</span>)}
      </div>}

      <div className="prompt-card-actions">
        <button type="button" onClick={handleCopy}>Copy Prompt</button>
        {prompt._id && <Link className="prompt-detail-btn" to={`/prompt/${prompt._id}`}>View Details</Link>}
        {prompt._id && user && <button type="button" className="favorite-btn" disabled={savingFavorite} onClick={addFavorite}>{savingFavorite ? "Saving..." : "Save"}</button>}
      </div>
      {message && <small className="prompt-card-message" role="status">{message}</small>}
    </article>
  );
}

export default PromptCard;
