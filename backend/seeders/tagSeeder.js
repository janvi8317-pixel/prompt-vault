
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Tag = require("../models/Tag");

const tagSeeder = async () => {
    try {
        await connectDB();

        await Tag.deleteMany({});

        await Tag.insertMany([
            {
                tagName: "JavaScript",
                description: "JavaScript programming tags",
                status: "active"
            },
            {
                tagName: "React",
                description: "React development tags",
                status: "active"
            },
            {
                tagName: "Node.js",
                description: "Node.js backend development tags",
                status: "active"
            },
            {
                tagName: "MongoDB",
                description: "MongoDB database related tags",
                status: "active"
            },
            {
                tagName: "HTML",
                description: "HTML web designing tags",
                status: "active"
            },
            {
                tagName: "CSS",
                description: "CSS styling related tags",
                status: "active"
            },
            {
                tagName: "Python",
                description: "Python programming tags",
                status: "active"
            },
            {
                tagName: "AI",
                description: "Artificial Intelligence related tags",
                status: "inactive"
            }
        ]);

        console.log("Tag Seeder Successfully Completed");

    } catch (error) {
        console.log("Tag Seeder Error:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

tagSeeder();
