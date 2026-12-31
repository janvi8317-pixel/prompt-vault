const User = require("../models/User");
const Prompt = require("../models/Prompt");
const Category = require("../models/Category");
const Tag = require("../models/Tag");
const Contact = require("../models/Contact");
const asyncHandler = require("../utils/asyncHandler");

// ADMIN DASHBOARD
const getDashboard = asyncHandler(async (req, res) => {

    const users = await User.countDocuments({
        role: "user"
    });

    const prompts = await Prompt.countDocuments();

    const categories = await Category.countDocuments({
        status: "active"
    });

    const tags = await Tag.countDocuments({
        status: "active"
    });

    const contacts = await Contact.countDocuments({
        status: "pending"
    });

    res.json({
        success: true,
        data: {
            totalUsers: users,
            totalPrompts: prompts,
            totalCategories: categories,
            totalTags: tags,
            pendingContacts: contacts
        }
    });
});

// GET ALL USERS
const getAllUsers = asyncHandler(async (req, res) => {

    const users = await User.find()
        .select("-password")
        .sort({ createdAt: -1 });

    res.json({
        count: users.length,
        data: users
    });
});

// GET SINGLE USER
const getUserById = asyncHandler(async (req, res) => {

    const user = await User.findById(req.params.id)
        .select("-password");

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json({ data: user });
});

// UPDATE USER STATUS
const updateUserStatus = asyncHandler(async (req, res) => {

    const { status } = req.body;

    if (!["active", "inactive"].includes(status)) {
        return res.status(400).json({
            message: "Invalid user status"
        });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    if (user.role === "admin") {
        return res.status(403).json({
            message: "Admin account cannot be changed here"
        });
    }

    user.status = status;
    await user.save();

    res.json({
        message: "User status updated",
        data: {
            _id: user._id,
            name: user.name,
            status: user.status
        }
    });
});

// DELETE USER
const deleteUser = asyncHandler(async (req, res) => {

    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    if (user.role === "admin") {
        return res.status(403).json({
            message: "Cannot delete admin account"
        });
    }

    await user.deleteOne();

    await Prompt.deleteMany({ userId: user._id });

    res.json({
        message: "User and their prompts deleted"
    });
});

module.exports = {
    getDashboard,
    getAllUsers,
    getUserById,
    updateUserStatus,
    deleteUser
};