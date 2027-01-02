
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function MyPrompts() {

  const [prompts, setPrompts] = useState([]);

  useEffect(() => {
    const getMyPrompts = async () => {
      try {
        const response = await api("/prompts/my-prompts");
        setPrompts(response.data.data || []);
      } catch (error) {
        console.log(error.message);
      }
    };

    getMyPrompts();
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

      <h1>My Prompts</h1>

      {prompts.map((prompt) => (
        <div key={prompt._id}>

          <h3>{prompt.title}</h3>

          <p>{prompt.description}</p>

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
