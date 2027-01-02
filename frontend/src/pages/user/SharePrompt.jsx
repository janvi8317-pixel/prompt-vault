

import React, { useEffect, useState } from "react";
import api from "../../services/api";

const SharePrompt = () => {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        promptText: "",
        categoryId: "",
        tags: [],
        visibility: "public"
    });

    const [message, setMessage] = useState("");
    const [categories, setCategories] = useState([]);
    const [tags, setTags] = useState([]);
    const [loadingOptions, setLoadingOptions] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        Promise.all([api.get("/categories?activeOnly=true"), api.get("/tags?activeOnly=true")])
            .then(([categoryResponse, tagResponse]) => {
                setCategories(categoryResponse.data.data || []);
                setTags(tagResponse.data.data || []);
            })
            .catch((error) => setMessage(error.response?.data?.message || "Unable to load categories and tags."))
            .finally(() => setLoadingOptions(false));
    }, []);

    const handleChange = (e) => {
        if (e.target.name === "tags") {
            setFormData((current) => ({ ...current, tags: Array.from(e.target.selectedOptions, (option) => option.value) }));
            return;
        }
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage("");

        try {
            const response = await api("/prompts", {
                method: "POST",
                body: JSON.stringify({
                    ...formData,
                    tags: formData.tags
                })
            });

            setMessage(response.data.message || "Prompt shared successfully!");

            setFormData({
                title: "",
                description: "",
                promptText: "",
                categoryId: "",
                tags: [],
                visibility: "public"
            });

        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to share prompt.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="form-container">

            <h2>Share Your Prompt</h2>
            {loadingOptions && <p>Loading categories and tags...</p>}

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Prompt Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter prompt title"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter description"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Prompt Text</label>
                    <textarea
                        name="promptText"
                        value={formData.promptText}
                        onChange={handleChange}
                        placeholder="Write your prompt here"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <select
                        name="categoryId"
                        value={formData.categoryId}
                        onChange={handleChange}
                        required
                        disabled={loadingOptions || categories.length === 0}
                    >
                        <option value="">Choose a category</option>
                        {categories.map((category) => <option key={category._id} value={category._id}>{category.categoryName}</option>)}
                    </select>
                </div>

                <div className="form-group">
                    <label>Tags</label>
                    <select name="tags" multiple value={formData.tags} onChange={handleChange} disabled={loadingOptions}>
                        {tags.map((tag) => <option key={tag._id} value={tag._id}>{tag.tagName}</option>)}
                    </select>
                </div>

                <button type="submit" className="btn btn-primary" disabled={submitting || loadingOptions || categories.length === 0}>
                    {submitting ? "Sharing..." : "Share Prompt"}
                </button>

            </form>

            {message && <p>{message}</p>}

        </div>
    );
};

export default SharePrompt;
