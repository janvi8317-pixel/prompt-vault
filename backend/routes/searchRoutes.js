
const express = require("express");
const router = express.Router();

const {
  searchPrompts
} = require("../controllers/searchController");

// Search Public Prompts
router.get("/", searchPrompts);

module.exports = router;
