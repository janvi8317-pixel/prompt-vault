
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../../services/api";
import useAuth from "../../hooks/useAuth";

function PromptDetails() {

  const { id } = useParams();

  const [prompt, setPrompt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    const getPrompt = async () => {
      try {
        const data = await api(`/prompts/${id}`);
        setPrompt(data.data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load this prompt.");
      } finally {
        setLoading(false);
      }
    };

    getPrompt();
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (!prompt) return <p role={error ? "alert" : undefined}>{error || "Prompt not found."}</p>;

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt.promptText || "");
      setMessage("Prompt copied.");
    } catch {
      setMessage("Unable to copy the prompt from this browser.");
    }
  };

  const addFavorite = async () => {
    try {
      await api.post("/favorites", { promptId: prompt._id });
      setMessage("Added to favorites.");
    } catch (requestError) {
      setMessage(requestError.response?.data?.message || "Unable to add favorite.");
    }
  };

  return (
    <article className="prompt-details">

      <h1>{prompt.title}</h1>

      <p>{prompt.description}</p>
      <p>Category: {prompt.categoryId?.categoryName || "Uncategorized"}</p>

      <h3>Prompt Content</h3>

      <p>{prompt.promptText}</p>

      <button
        onClick={copyPrompt}
      >
        Copy Prompt
      </button>
      {user && <button type="button" onClick={addFavorite}>Add to favorites</button>}
      {message && <p role="status">{message}</p>}
      {user && (
        <Link to={`/user/comments?promptId=${prompt._id}`}>View comments</Link>
      )}

    </article>
  );
}

export default PromptDetails;
