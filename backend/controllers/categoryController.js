const Category = require("../models/Category");
const asyncHandler = require("../utils/asyncHandler");

// ADD CATEGORY
const addCategory = asyncHandler(async (req, res) => {

    const { categoryName, description } = req.body;

    const exists = await Category.findOne({ categoryName });

    if (exists) {
        return res.status(400).json({
            message: "Category already exists"
        });
    }

    const category = await Category.create({
        categoryName,
        description,
        image: req.file ? `/uploads/categories/${req.file.filename}` : (req.body.image || "")
    });

    res.status(201).json({
        message: "Category added successfully",
        data: category
    });
});

// GET ALL CATEGORIES
const getCategories = asyncHandler(async (req, res) => {

    const filter = req.user?.role === "admin" && req.query.activeOnly !== "true"
        ? {}
        : { status: { $in: ["active", "Active"] } };
    const categories = await Category.find(filter).sort({ createdAt: -1 });

    res.json({
        count: categories.length,
        data: categories
    });
});

// GET SINGLE CATEGORY
const getCategoryById = asyncHandler(async (req, res) => {

    const category = await Category.findById(req.params.id);

    if (!category) {
        return res.status(404).json({
            message: "Category not found"
        });
    }

    res.json({ data: category });
});

// UPDATE CATEGORY
const updateCategory = asyncHandler(async (req, res) => {

    const category = await Category.findById(req.params.id);

    if (!category) {
        return res.status(404).json({
            message: "Category not found"
        });
    }

    if (req.body.categoryName !== undefined) {
        category.categoryName = req.body.categoryName;
    }

    if (req.body.description !== undefined) {
        category.description = req.body.description;
    }

    if (req.body.status !== undefined) {
        category.status = req.body.status;
    }

    if (req.file) {
        category.image = `/uploads/categories/${req.file.filename}`;
    } else if (req.body.image !== undefined) {
        category.image = req.body.image;
    }

    await category.save();

    res.json({
        message: "Category updated successfully",
        data: category
    });
});

// DELETE CATEGORY
const deleteCategory = asyncHandler(async (req, res) => {

    const category = await Category.findById(req.params.id);

    if (!category) {
        return res.status(404).json({
            message: "Category not found"
        });
    }

    category.status = "inactive";
    await category.save();

    res.json({
        message: "Category deactivated successfully"
    });
});

module.exports = {
    addCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};
