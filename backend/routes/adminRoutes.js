const express = require("express");
const router = express.Router();

const {
    getDashboard,
    getAllUsers,
    getUserById,
    updateUserStatus,
    deleteUser
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

router.use(protect, adminOnly);

router.get("/dashboard", getDashboard);

router.get("/users", getAllUsers);

router.get("/users/:id", getUserById);

router.put("/users/:id/status", updateUserStatus);

router.delete("/users/:id", deleteUser);

module.exports = router;