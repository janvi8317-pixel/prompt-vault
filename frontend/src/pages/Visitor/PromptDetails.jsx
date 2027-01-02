
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../../services/api";

function PromptDetails() {

  const { id } = useParams();

  const [prompt, setPrompt] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPrompt = async () => {
      try {
        const data = await api(`/prompts/${id}`);
        setPrompt(data.data);
      } catch (error) {
        console.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    getPrompt();
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (!prompt) return <p>Prompt not found.</p>;

  return (
    <article className="prompt-details">

      <h1>{prompt.title}</h1>

      <p>{prompt.description}</p>

      <h3>Prompt Content</h3>

      <p>{prompt.promptText}</p>

      <button
        onClick={() => {
          navigator.clipboard.writeText(prompt.promptText || "");
          alert("Prompt copied!");
        }}
      >
        Copy Prompt
      </button>
      {localStorage.getItem("token") && (
        <Link to={`/user/comments?promptId=${prompt._id}`}>View comments</Link>
      )}

    </article>
  );
}

export default PromptDetails;
