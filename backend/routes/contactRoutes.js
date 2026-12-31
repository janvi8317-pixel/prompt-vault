const express = require("express");
const router = express.Router();

const {
    createContact,
    getContacts,
    replyContact,
    updateContactStatus
} = require("../controllers/contactController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// Visitor / User / Admin
router.post("/", createContact);

// Admin only
router.get("/", protect, adminOnly, getContacts);

router.put("/:id/reply", protect, adminOnly, replyContact);

router.put("/:id/status", protect, adminOnly, updateContactStatus);

module.exports = router;