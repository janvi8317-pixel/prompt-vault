const express = require("express");
const router = express.Router();

const {
  sharePrompt
} = require("../controllers/shareController");

const { protect } = require("../middleware/authMiddleware");

// Share Prompt
router.get("/:id", protect, sharePrompt);

module.exports = router;