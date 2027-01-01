
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

function EditPrompt() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    content: "",
    category: "",
    visibility: "public"
  });

  useEffect(() => {
    const getPrompt = async () => {
      try {
        const data = await api(`/prompts/${id}`);
        const prompt = data.prompt;

        setForm({
          title: prompt.title || "",
          description: prompt.description || "",
          content: prompt.content || "",
          category: prompt.category?._id || prompt.category || "",
          visibility: prompt.visibility || "public"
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

        <textarea name="content" value={form.content}
          onChange={handleChange} required />

        <input name="category" value={form.category}
          onChange={handleChange} />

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
