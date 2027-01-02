
const mongoose = require("mongoose");

const promptSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    promptText: {
        type: String,
        required: true
    },

    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },

    tags: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag"
    }],

    visibility: {
        type: String,
        enum: ["public", "private", "Public", "Private"],
        default: "public"
    },

    status: {
        type: String,
        enum: ["active", "inactive", "Active", "Inactive"],
        default: "active"
    },

    isFeatured: {
        type: Boolean,
        default: false
    },

    createdAt: {
        type: Date,
        default: Date.now
    },

    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Prompt", promptSchema);
