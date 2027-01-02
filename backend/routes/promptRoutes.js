const express = require("express");
const router = express.Router();

const {
    addPrompt,
    getPublicPrompts,
    getPromptById,
    getMyPrompts,
    updatePrompt,
    deletePrompt,
    searchPrompts,
    getAllPrompts
} = require("../controllers/promptController");

const { protect, optionalAuth } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// Public APIs
router.get("/public", getPublicPrompts);
router.get("/search", searchPrompts);

// User APIs
router.post("/", protect, addPrompt);
router.get("/my-prompts", protect, getMyPrompts);

// Admin API
router.get("/admin/all", protect, adminOnly, getAllPrompts);

// Single prompt
router.get("/:id", optionalAuth, getPromptById);
router.put("/:id", protect, updatePrompt);
router.delete("/:id", protect, deletePrompt);

module.exports = router;
