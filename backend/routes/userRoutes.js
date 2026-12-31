const express = require("express");
const router = express.Router();

const {
    getProfile,
    updateProfile
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const { profileUpload } = require("../middleware/uploadMiddleware");

router.get("/profile", protect, getProfile);

router.put(
    "/profile",
    protect,
    profileUpload.single("profileImage"),
    updateProfile
);

module.exports = router;