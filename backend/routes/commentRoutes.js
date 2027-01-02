const express = require("express");
const { getComments, addComment } = require("../controllers/commentController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();
router.get("/:promptId", getComments);
router.post("/:promptId", protect, addComment);

module.exports = router;
