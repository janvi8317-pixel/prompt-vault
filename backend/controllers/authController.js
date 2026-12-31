const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const asyncHandler = require("../utils/asyncHandler");

// REGISTER USER
const registerUser = asyncHandler(async (req, res) => {

    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please enter all required fields"
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: "Password must be at least 8 characters"
        });
    }

    const existingUser = await User.findOne({
        email: email.toLowerCase()
    });

    if (existingUser) {
        return res.status(400).json({
            message: "Email already registered"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        phone,
        role: "user"
    });

    res.status(201).json({
        success: true,
        message: "Registration successful",
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        },
        token: generateToken(user._id)
    });
});

// LOGIN USER
const loginUser = asyncHandler(async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({
        email: email?.toLowerCase()
    });

    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    if (user.status !== "active") {
        return res.status(403).json({
            message: "Your account is inactive"
        });
    }

    const isMatch = await bcrypt.compare(
        password || "",
        user.password
    );

    if (!isMatch) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    res.json({
        success: true,
        message: "Login successful",
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            profileImage: user.profileImage
        },
        token: generateToken(user._id)
    });
});

// GET CURRENT USER
const getMe = asyncHandler(async (req, res) => {

    res.json({
        success: true,
        user: req.user
    });
});

module.exports = {
    registerUser,
    loginUser,
    getMe
};