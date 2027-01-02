
import React, { useEffect, useState } from "react";
import api from "../../services/api";

function AddPrompt() {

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
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    Promise.all([api.get("/categories?activeOnly=true"), api.get("/tags?activeOnly=true")])
      .then(([categoryResponse, tagResponse]) => {
        setCategories(categoryResponse.data.data || []);
        setTags(tagResponse.data.data || []);
      })
      .catch((err) => setError(err.response?.data?.message || "Unable to load categories and tags."))
      .finally(() => setLoadingOptions(false));
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await api("/prompts", {
        method: "POST",
        data: form
      });

      setSuccess("Prompt added successfully.");

      setForm({
        title: "",
        description: "",
        promptText: "",
        categoryId: "",
        tags: [],
        visibility: "public"
      });

    } catch (error) {
      setError(error.response?.data?.message || "Unable to add prompt.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>

      <h1>Add New Prompt</h1>

      {error && <p className="form-error" role="alert">{error}</p>}
      {success && <p className="form-success" role="status">{success}</p>}
      {loadingOptions && <p>Loading categories and tags...</p>}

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

        <select
          name="categoryId"
          value={form.categoryId}
          onChange={handleChange}
          required
          disabled={loadingOptions || categories.length === 0}
        >
          <option value="">Choose a category</option>
          {categories.map((category) => <option key={category._id} value={category._id}>{category.categoryName}</option>)}
        </select>

        <label htmlFor="prompt-tags">Tags</label>
        <select id="prompt-tags" name="tags" multiple value={form.tags} onChange={(event) => setForm((current) => ({ ...current, tags: Array.from(event.target.selectedOptions, (option) => option.value) }))} disabled={loadingOptions}>
          {tags.map((tag) => <option key={tag._id} value={tag._id}>{tag.tagName}</option>)}
        </select>

        <select
          name="visibility"
          value={form.visibility}
          onChange={handleChange}
        >
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>

        <button type="submit" disabled={submitting || loadingOptions || categories.length === 0}>
          {submitting ? "Adding..." : "Add Prompt"}
        </button>

      </form>

    </div>
  );
}

export default AddPrompt;
