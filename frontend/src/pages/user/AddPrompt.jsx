
import React, { useState } from "react";
import api from "../../services/api";

function AddPrompt() {

  const [form, setForm] = useState({
    title: "",
    description: "",
    promptText: "",
    categoryId: "",
    visibility: "public"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api("/prompts", {
        method: "POST",
        body: JSON.stringify(form)
      });

      alert("Prompt Added Successfully!");

      setForm({
        title: "",
        description: "",
        promptText: "",
        categoryId: "",
        visibility: "public"
      });

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>

      <h1>Add New Prompt</h1>

      <form onSubmit={handleSubmit}>

        <input
          name="title"
          placeholder="Prompt Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <textarea
          name="promptText"
          placeholder="Enter Prompt Content"
          value={form.promptText}
          onChange={handleChange}
          required
        />

        <input
          name="categoryId"
          placeholder="Category ID"
          value={form.categoryId}
          onChange={handleChange}
          required
        />

        <select
          name="visibility"
          value={form.visibility}
          onChange={handleChange}
        >
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>

        <button type="submit">
          Add Prompt
        </button>

      </form>

    </div>
  );
}

export default AddPrompt;
