
import React, { useEffect, useState } from "react";
import api from "../../services/api";

function ManagePrompts() {

  const [prompts, setPrompts] = useState([]);

  useEffect(() => {
    const getPrompts = async () => {
      try {
        const response = await api("/prompts/admin/all");
        setPrompts(response.data.data || []);
      } catch (error) {
        alert(error.message);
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

      setPrompts(
        prompts.filter((prompt) => prompt._id !== id)
      );

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>

      <h1>Manage All Prompts</h1>

      {prompts.map((prompt) => (
        <div key={prompt._id}>

          <h3>{prompt.title}</h3>

          <p>{prompt.description}</p>

          <p>Visibility: {prompt.visibility}</p>

          <button onClick={() => deletePrompt(prompt._id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default ManagePrompts;
