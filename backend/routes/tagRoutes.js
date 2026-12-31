const express = require("express");
const router = express.Router();

const {
    addTag,
    getTags,
    getTagById,
    updateTag,
    deleteTag
} = require("../controllers/tagController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

router.get("/", getTags);
router.get("/:id", getTagById);

router.post("/", protect, adminOnly, addTag);
router.put("/:id", protect, adminOnly, updateTag);
router.delete("/:id", protect, adminOnly, deleteTag);

module.exports = router;