

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

dotenv.config();

const connectDB = require("./Config/db");

const { notFound, errorHandler } =
    require("./middleware/errorMiddleware");

const app = express();

// Database
connectDB();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static Images
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// Home API
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Prompt Vault Backend API"
    });
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/prompts", require("./routes/promptRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/tags", require("./routes/tagRoutes"));
app.use("/api/favorites", require("./routes/favoriteRoutes"));
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/search",require("./routes/searchRoutes"));


// Share Routes
const shareRoutes = require("./routes/shareRoutes");
app.use("/api/share", shareRoutes);

// Error Handling
app.use(notFound);
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
