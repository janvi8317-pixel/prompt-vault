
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
  tags: [],
    visibility: "public"
  });
const [categories, setCategories] = useState([]);
const [tags, setTags] = useState([]);
const [loading, setLoading] = useState(true);
const [saving, setSaving] = useState(false);
const [message, setMessage] = useState("");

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
          tags: (prompt.tags || []).map((tag) => (typeof tag === "object" ? tag._id : tag)),
          visibility: (prompt.visibility || "public").toLowerCase()
        });

      } catch (error) {
        setMessage(error.response?.data?.message || "Unable to load prompt.");
      }
    };

    Promise.all([getPrompt(), api.get("/categories?activeOnly=true"), api.get("/tags?activeOnly=true")])
      .then(([, categoryResponse, tagResponse]) => {
        setCategories(categoryResponse.data.data || []);
        setTags(tagResponse.data.data || []);
      })
      .catch((error) => setMessage(error.response?.data?.message || "Unable to load categories and tags."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      await api(`/prompts/${id}`, {
        method: "PUT",
        data: form
      });

      setMessage("Prompt updated successfully.");
      navigate("/user/my-prompts");

    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to update prompt.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>

      <h1>Edit Prompt</h1>
      {message && <p role="status">{message}</p>}
      {loading && <p>Loading prompt...</p>}

      {!loading && <form onSubmit={handleSubmit}>

        <input name="title" value={form.title}
          onChange={handleChange} required />

        <textarea name="description" value={form.description}
          onChange={handleChange} required />

        <textarea name="promptText" value={form.promptText}
          onChange={handleChange} required />

        <select name="categoryId" value={form.categoryId} onChange={handleChange} required>
          <option value="">Choose a category</option>
          {categories.map((category) => <option key={category._id} value={category._id}>{category.categoryName}</option>)}
        </select>

        <label htmlFor="edit-prompt-tags">Tags</label>
        <select id="edit-prompt-tags" name="tags" multiple value={form.tags} onChange={(event) => setForm((current) => ({ ...current, tags: Array.from(event.target.selectedOptions, (option) => option.value) }))}>
          {tags.map((tag) => <option key={tag._id} value={tag._id}>{tag.tagName}</option>)}
        </select>

        <select name="visibility" value={form.visibility}
          onChange={handleChange}>
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>

        <button type="submit" disabled={saving}>{saving ? "Saving..." : "Update Prompt"}</button>

      </form>}

    </div>
  );
}

export default EditPrompt;
