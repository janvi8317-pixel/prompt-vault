
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function MyPrompts() {

  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const getMyPrompts = async () => {
      try {
        const response = await api("/prompts/my-prompts");
        setPrompts(response.data.data || []);
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load your prompts.");
      } finally {
        setLoading(false);
      }
    };

    getMyPrompts();
  }, []);

  const deletePrompt = async (id) => {
    if (!window.confirm("Delete this prompt?")) return;

    try {
      setError("");
      setSuccess("");
      await api(`/prompts/${id}`, {
        method: "DELETE"
      });

      setPrompts((current) => current.filter((prompt) => prompt._id !== id));
      setSuccess("Prompt deleted.");

    } catch (error) {
      setError(error.response?.data?.message || "Unable to delete prompt.");
    }
  };

  return (
    <div>

      <h1>My Prompts</h1>
      {error && <p role="alert">{error}</p>}
      {success && <p className="form-success" role="status">{success}</p>}

      {loading ? <p>Loading prompts...</p> : prompts.length === 0 ? <p>You have not added any prompts yet.</p> : prompts.map((prompt) => (
        <div key={prompt._id}>

          <h3>{prompt.title}</h3>

          <p>{prompt.description}</p>

          <Link to={`/prompt/${prompt._id}`}>View</Link>

          <Link to={`/user/edit-prompt/${prompt._id}`}>
            Edit
          </Link>

          <button onClick={() => deletePrompt(prompt._id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default MyPrompts;
