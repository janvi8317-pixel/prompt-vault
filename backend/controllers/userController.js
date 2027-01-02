const User = require("../models/User");
const bcrypt = require("bcryptjs");
const asyncHandler = require("../utils/asyncHandler");

// GET PROFILE
const getProfile = asyncHandler(async (req, res) => {

    const user = await User.findById(req.user._id)
        .select("-password");

    res.json({
        success: true,
        data: user
    });
});

// UPDATE PROFILE
const updateProfile = asyncHandler(async (req, res) => {

    const { name, email, phone, password } = req.body;

    const user = await User.findById(req.user._id);

    if (name) user.name = name;
    if (email && email.toLowerCase() !== user.email) {
        const emailInUse = await User.exists({ email: email.toLowerCase(), _id: { $ne: user._id } });
        if (emailInUse) return res.status(409).json({ message: "Email is already in use" });
        user.email = email.toLowerCase();
    }
    if (phone !== undefined) user.phone = phone;

    if (req.file) {
        user.profileImage = `/uploads/profiles/${req.file.filename}`;
    }

    if (password) {
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        user.password = await bcrypt.hash(password, 12);
    }

    await user.save();

    res.json({
        success: true,
        message: "Profile updated successfully",
        data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            profileImage: user.profileImage
        }
    });
});

module.exports = {
    getProfile,
    updateProfile
};
