const express = require("express");
const router = express.Router();

const {
    addCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} = require("../controllers/categoryController");

const { protect, optionalAuth } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");
const { categoryUpload } = require("../middleware/uploadMiddleware");

router.get("/", optionalAuth, getCategories);
router.get("/:id", getCategoryById);

router.post(
    "/",
    protect,
    adminOnly,
    categoryUpload.single("image"),
    addCategory
);

router.put(
    "/:id",
    protect,
    adminOnly,
    categoryUpload.single("image"),
    updateCategory
);

router.delete("/:id", protect, adminOnly, deleteCategory);

module.exports = router;
