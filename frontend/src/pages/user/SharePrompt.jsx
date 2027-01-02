

import React, { useState } from "react";
import api from "../../services/api";

const SharePrompt = () => {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        promptText: "",
        categoryId: "",
        tags: "",
        visibility: "public"
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api("/prompts", {
                method: "POST",
                body: JSON.stringify({
                    ...formData,
                    tags: formData.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
                })
            });

            setMessage(response.data.message || "Prompt shared successfully!");

            setFormData({
                title: "",
                description: "",
                promptText: "",
                categoryId: "",
                tags: "",
                visibility: "public"
            });

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Something went wrong!"
            );
        }
    };

    return (
        <div className="form-container">

            <h2>Share Your Prompt</h2>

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
                    <input
                        type="text"
                        name="categoryId"
                        value={formData.categoryId}
                        onChange={handleChange}
                        placeholder="Enter category ID"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Tags</label>
                    <input
                        type="text"
                        name="tags"
                        value={formData.tags}
                        onChange={handleChange}
                        placeholder="Comma separated tag IDs"
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    Share Prompt
                </button>

            </form>

            {message && <p>{message}</p>}

        </div>
    );
};

export default SharePrompt;
