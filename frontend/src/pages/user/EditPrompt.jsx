
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

function EditPrompt() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    promptText: "",
    categoryId: "",
    visibility: "public"
  });

  useEffect(() => {
    const getPrompt = async () => {
      try {
        const response = await api(`/prompts/${id}`);
        const prompt = response.data.data;

        setForm({
          title: prompt.title || "",
          description: prompt.description || "",
          promptText: prompt.promptText || "",
          categoryId: prompt.categoryId?._id || prompt.categoryId || "",
          visibility: (prompt.visibility || "public").toLowerCase()
        });

      } catch (error) {
        alert(error.message);
      }
    };

    getPrompt();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api(`/prompts/${id}`, {
        method: "PUT",
        body: JSON.stringify(form)
      });

      alert("Prompt Updated Successfully!");
      navigate("/user/my-prompts");

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>

      <h1>Edit Prompt</h1>

      <form onSubmit={handleSubmit}>

        <input name="title" value={form.title}
          onChange={handleChange} required />

        <textarea name="description" value={form.description}
          onChange={handleChange} required />

        <textarea name="promptText" value={form.promptText}
          onChange={handleChange} required />

        <input name="categoryId" value={form.categoryId}
          onChange={handleChange} required />

        <select name="visibility" value={form.visibility}
          onChange={handleChange}>
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>

        <button type="submit">Update Prompt</button>

      </form>

    </div>
  );
}

export default EditPrompt;
