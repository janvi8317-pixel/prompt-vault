
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../Config/db");
const Category = require("../models/Category");

const categorySeeder = async () => {
    try {
        await connectDB();

        await Category.deleteMany({});

        await Category.insertMany([
            {
                categoryName: "Programming",
                description: "Programming related prompts",
                image: "programming.jpg",
                status: "Active"
            },
            {
                categoryName: "Web Development",
                description: "Website development prompts",
                image: "web-development.jpg",
                status: "Active"
            },
            {
                categoryName: "Graphic Design",
                description: "Graphic design related prompts",
                image: "graphic-design.jpg",
                status: "Active"
            },
            {
                categoryName: "Digital Marketing",
                description: "Digital marketing related prompts",
                image: "digital-marketing.jpg",
                status: "Active"
            },
            {
                categoryName: "Education",
                description: "Educational related prompts",
                image: "education.jpg",
                status: "Inactive"
            }
        ]);

        console.log("Category Seeder Successfully Completed");

    } catch (error) {
        console.log("Category Seeder Error:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

categorySeeder();
