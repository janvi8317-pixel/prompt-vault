
import React from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useState } from "react";

function PromptCard({ prompt = {} }) {
  const [message, setMessage] = useState("");
  const handleCopy = () => {
    const text = prompt.promptText || "";

    if (!text) {
      alert("No prompt text available!");
      return;
    }

    navigator.clipboard.writeText(text)
      .then(() => alert("Prompt copied successfully!"))
      .catch(() => alert("Unable to copy prompt."));
  };

  const addFavorite = async () => {
    try {
      await api("/favorites", { method: "POST", data: { promptId: prompt._id } });
      setMessage("Added to favorites");
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to add favorite");
    }
  };

  return (
    <div className="prompt-card">

      <h3>{prompt.title || "Untitled Prompt"}</h3>

      <p>{prompt.description || "No description available."}</p>
      {prompt._id && <Link to={`/prompt/${prompt._id}`}>View prompt</Link>}

      <div className="prompt-card-tags">
        {prompt.tags?.map((tag, index) => (
          <span key={index}>
            {typeof tag === "object" ? tag.tagName : tag}
          </span>
        ))}
      </div>

      <button onClick={handleCopy}>
        Copy Prompt
      </button>
      {prompt._id && localStorage.getItem("token") && <button type="button" onClick={addFavorite}>Add to favorites</button>}
      {message && <small role="status">{message}</small>}

    </div>
  );
}

export default PromptCard;
