const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    promptId: { type: mongoose.Schema.Types.ObjectId, ref: "Prompt", required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    comment: { type: String, required: true, trim: true, maxlength: 2000 }
}, { timestamps: true });

module.exports = mongoose.model("Comment", commentSchema);
