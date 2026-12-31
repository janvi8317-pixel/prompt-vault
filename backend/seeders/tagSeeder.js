
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../Config/db");
const Tag = require("../models/Tag");

const tagSeeder = async () => {
    try {
        await connectDB();

        await Tag.deleteMany({});

        await Tag.insertMany([
            {
                tagName: "JavaScript",
                description: "JavaScript programming tags",
                status: "Active"
            },
            {
                tagName: "React",
                description: "React development tags",
                status: "Active"
            },
            {
                tagName: "Node.js",
                description: "Node.js backend development tags",
                status: "Active"
            },
            {
                tagName: "MongoDB",
                description: "MongoDB database related tags",
                status: "Active"
            },
            {
                tagName: "HTML",
                description: "HTML web designing tags",
                status: "Active"
            },
            {
                tagName: "CSS",
                description: "CSS styling related tags",
                status: "Active"
            },
            {
                tagName: "Python",
                description: "Python programming tags",
                status: "Active"
            },
            {
                tagName: "AI",
                description: "Artificial Intelligence related tags",
                status: "Inactive"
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
