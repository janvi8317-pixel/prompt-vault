
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const mongoose = require("mongoose");

const connectDB = require("../config/db");
const Prompt = require("../models/Prompt");
const User = require("../models/User");
const Category = require("../models/Category");
const Tag = require("../models/Tag");

const promptSeeder = async () => {
    try {
        await connectDB();

        // Get User, Category and Tags from MongoDB
        const user = await User.findOne();
        const categories = await Category.find();
        const tags = await Tag.find();

        // Check data availability
        if (!user) {
            throw new Error("Please run User Seeder first");
        }

        if (categories.length === 0) {
            throw new Error("Please run Category Seeder first");
        }

        if (tags.length === 0) {
            throw new Error("Please run Tag Seeder first");
        }

        // Delete old prompts
        await Prompt.deleteMany({});

        // Insert Prompt Data
        await Prompt.insertMany([
            {
                userId: user._id,
                title: "JavaScript Basics",
                description: "Learn JavaScript programming basics",
                promptText: "Explain JavaScript variables, data types and functions with simple examples.",
                categoryId: categories[0]._id,
                tags: [tags[0]._id, tags[1]._id],
                visibility: "public",
                status: "active",
                isFeatured: true
            },
            {
                userId: user._id,
                title: "React Components",
                description: "Learn React components and props",
                promptText: "Explain React components, props and state with beginner friendly examples.",
                categoryId: categories[1]._id,
                tags: [tags[1]._id, tags[0]._id],
                visibility: "public",
                status: "active",
                isFeatured: true
            },
            {
                userId: user._id,
                title: "MongoDB Database",
                description: "Learn MongoDB database concepts",
                promptText: "Explain MongoDB collections, documents and CRUD operations with examples.",
                categoryId: categories[0]._id,
                tags: [tags[3]._id],
                visibility: "private",
                status: "active",
                isFeatured: false
            },
            {
                userId: user._id,
                title: "HTML and CSS Design",
                description: "Learn website designing",
                promptText: "Create a responsive website using HTML and CSS with a navigation bar and footer.",
                categoryId: categories[1]._id,
                tags: [tags[4]._id, tags[5]._id],
                visibility: "public",
                status: "active",
                isFeatured: false
            },
            {
                userId: user._id,
                title: "Python Programming",
                description: "Learn Python programming",
                promptText: "Explain Python loops, functions and lists with easy examples.",
                categoryId: categories[0]._id,
                tags: [tags[6]._id],
                visibility: "private",
                status: "inactive",
                isFeatured: false
            }
        ]);

        console.log("Prompt Seeder Successfully Completed");

    } catch (error) {
        console.log("Prompt Seeder Error:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

promptSeeder();
