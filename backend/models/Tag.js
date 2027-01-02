
const mongoose = require("mongoose");

const tagSchema = new mongoose.Schema({
    tagName: {
        type: String,
        required: true
    },

    description: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: ["active", "inactive", "Active", "Inactive"],
        default: "active"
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

module.exports = mongoose.model("Tag", tagSchema);
