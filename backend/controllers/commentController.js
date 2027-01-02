const Comment = require("../models/Comment");
const Prompt = require("../models/Prompt");
const asyncHandler = require("../utils/asyncHandler");

const getComments = asyncHandler(async (req, res) => {
    const prompt = await Prompt.findOne({ _id: req.params.promptId, visibility: { $in: ["public", "Public"] }, status: { $in: ["active", "Active"] } });
    if (!prompt) return res.status(404).json({ message: "Public prompt not found" });
    const comments = await Comment.find({ promptId: prompt._id }).populate("userId", "name profileImage").sort({ createdAt: -1 });
    res.json({ success: true, count: comments.length, data: comments });
});

const addComment = asyncHandler(async (req, res) => {
    const commentText = req.body.comment?.trim();
    if (!commentText) return res.status(400).json({ message: "Comment is required" });
    const prompt = await Prompt.findOne({ _id: req.params.promptId, visibility: { $in: ["public", "Public"] }, status: { $in: ["active", "Active"] } });
    if (!prompt) return res.status(404).json({ message: "Public prompt not found" });
    const comment = await Comment.create({ promptId: prompt._id, userId: req.user._id, comment: commentText });
    await comment.populate("userId", "name profileImage");
    res.status(201).json({ success: true, message: "Comment added", data: comment });
});

module.exports = { getComments, addComment };
