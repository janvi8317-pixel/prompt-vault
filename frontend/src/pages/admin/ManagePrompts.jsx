
import React, { useEffect, useState } from "react";
import api from "../../services/api";

function ManagePrompts() {

  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getPrompts = async () => {
      try {
        const response = await api("/prompts/admin/all");
        setPrompts(response.data.data || []);
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load prompts.");
      } finally {
        setLoading(false);
      }
    };

    getPrompts();
  }, []);

  const deletePrompt = async (id) => {

    if (!window.confirm("Delete this prompt?")) return;

    try {
      await api(`/prompts/${id}`, {
        method: "DELETE"
      });

      setPrompts((current) => current.filter((prompt) => prompt._id !== id));

    } catch (error) {
      setError(error.response?.data?.message || "Unable to delete prompt.");
    }
  };

  return (
    <div>

      <h1>Manage All Prompts</h1>
      {error && <p role="alert">{error}</p>}

      {loading ? <p>Loading prompts...</p> : prompts.length === 0 ? <p>No prompts found.</p> : (
        <div className="table-container">
          <table>
            <thead><tr><th>Prompt</th><th>Owner</th><th>Category</th><th>Visibility</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>{prompts.map((prompt) => (
              <tr key={prompt._id}>
                <td><strong>{prompt.title}</strong><br />{prompt.description}</td>
                <td>{prompt.userId?.name || "Unknown"}</td>
                <td>{prompt.categoryId?.categoryName || "Uncategorized"}</td>
                <td>{prompt.visibility}</td><td>{prompt.status}</td>
                <td><button type="button" onClick={() => deletePrompt(prompt._id)}>Delete</button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default ManagePrompts;
