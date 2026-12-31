const Prompt = require("../models/Prompt");
const asyncHandler = require("../utils/asyncHandler");

// ADD PROMPT
const addPrompt = asyncHandler(async (req, res) => {

    const {
        title,
        description,
        promptText,
        categoryId,
        tags,
        visibility
    } = req.body;

    const prompt = await Prompt.create({
        userId: req.user._id,
        title,
        description,
        promptText,
        categoryId,
        tags: tags || [],
        visibility: visibility || "public"
    });

    res.status(201).json({
        success: true,
        message: "Prompt added successfully",
        data: prompt
    });
});

// EXPLORE PUBLIC PROMPTS
const getPublicPrompts = asyncHandler(async (req, res) => {

    const prompts = await Prompt.find({
        visibility: "public",
        status: "active"
    })
        .populate("userId", "name")
        .populate("categoryId", "categoryName")
        .populate("tags", "tagName")
        .sort({ createdAt: -1 });

    res.json({
        success: true,
        count: prompts.length,
        data: prompts
    });
});

// GET SINGLE PROMPT
const getPromptById = asyncHandler(async (req, res) => {

    const prompt = await Prompt.findById(req.params.id)
        .populate("userId", "name")
        .populate("categoryId", "categoryName")
        .populate("tags", "tagName");

    if (!prompt) {
        return res.status(404).json({
            message: "Prompt not found"
        });
    }

    const isAdmin = req.user?.role === "admin";

    const isOwner = req.user &&
        prompt.userId._id.toString() === req.user._id.toString();

    if (
        prompt.status !== "active" ||
        (prompt.visibility === "private" && !isAdmin && !isOwner)
    ) {
        return res.status(404).json({
            message: "Prompt not found"
        });
    }

    res.json({
        success: true,
        data: prompt
    });
});

// MY PROMPTS
const getMyPrompts = asyncHandler(async (req, res) => {

    const prompts = await Prompt.find({
        userId: req.user._id
    }).populate("categoryId", "categoryName");

    res.json({
        success: true,
        count: prompts.length,
        data: prompts
    });
});

// UPDATE PROMPT
const updatePrompt = asyncHandler(async (req, res) => {

    const prompt = await Prompt.findById(req.params.id);

    if (!prompt) {
        return res.status(404).json({
            message: "Prompt not found"
        });
    }

    if (
        prompt.userId.toString() !== req.user._id.toString() &&
        req.user.role !== "admin"
    ) {
        return res.status(403).json({
            message: "You can only edit your own prompts"
        });
    }

    const allowedFields = [
        "title",
        "description",
        "promptText",
        "categoryId",
        "tags",
        "visibility",
        "status",
        "isFeatured"
    ];

    allowedFields.forEach((field) => {
        if (
            req.body[field] !== undefined &&
            (field !== "isFeatured" || req.user.role === "admin") &&
            (field !== "status" || req.user.role === "admin")
        ) {
            prompt[field] = req.body[field];
        }
    });

    await prompt.save();

    res.json({
        success: true,
        message: "Prompt updated successfully",
        data: prompt
    });
});

// DELETE PROMPT
const deletePrompt = asyncHandler(async (req, res) => {

    const prompt = await Prompt.findById(req.params.id);

    if (!prompt) {
        return res.status(404).json({
            message: "Prompt not found"
        });
    }

    if (
        prompt.userId.toString() !== req.user._id.toString() &&
        req.user.role !== "admin"
    ) {
        return res.status(403).json({
            message: "You can only delete your own prompts"
        });
    }

    await prompt.deleteOne();

    res.json({
        success: true,
        message: "Prompt deleted successfully"
    });
});

// SEARCH PROMPTS
const searchPrompts = asyncHandler(async (req, res) => {

    const keyword = req.query.keyword || "";

    const searchFilter = {
        visibility: "public",
        status: "active",
        $or: [
            { title: { $regex: keyword, $options: "i" } },
            { description: { $regex: keyword, $options: "i" } },
            { promptText: { $regex: keyword, $options: "i" } }
        ]
    };

    const prompts = await Prompt.find(searchFilter)
        .populate("categoryId", "categoryName")
        .populate("tags", "tagName");

    res.json({
        success: true,
        count: prompts.length,
        data: prompts
    });
});

// ADMIN GET ALL PROMPTS
const getAllPrompts = asyncHandler(async (req, res) => {

    const prompts = await Prompt.find()
        .populate("userId", "name email")
        .populate("categoryId", "categoryName")
        .populate("tags", "tagName")
        .sort({ createdAt: -1 });

    res.json({
        success: true,
        count: prompts.length,
        data: prompts
    });
});

module.exports = {
    addPrompt,
    getPublicPrompts,
    getPromptById,
    getMyPrompts,
    updatePrompt,
    deletePrompt,
    searchPrompts,
    getAllPrompts
};