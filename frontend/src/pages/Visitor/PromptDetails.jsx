
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function PromptDetails() {

  const { id } = useParams();

  const [prompt, setPrompt] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPrompt = async () => {
      try {
        const data = await api(`/prompts/${id}`);
        setPrompt(data.prompt);
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };

    getPrompt();
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (!prompt) return <p>Prompt not found.</p>;

  return (
    <div>

      <h1>{prompt.title}</h1>

      <p>{prompt.description}</p>

      <h3>Prompt Content</h3>

      <p>{prompt.content}</p>

      <button
        onClick={() => {
          navigator.clipboard.writeText(prompt.content || "");
          alert("Prompt copied!");
        }}
      >
        Copy Prompt
      </button>

    </div>
  );
}

export default PromptDetails;
