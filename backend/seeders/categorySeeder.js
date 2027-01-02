
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Category = require("../models/Category");

const categorySeeder = async () => {
    try {
        await connectDB();

        await Category.deleteMany({});

        await Category.insertMany([
            {
                categoryName: "Programming",
                description: "Programming related prompts",
                image: "",
                status: "active"
            },
            {
                categoryName: "Web Development",
                description: "Website development prompts",
                image: "",
                status: "active"
            },
            {
                categoryName: "Graphic Design",
                description: "Graphic design related prompts",
                image: "",
                status: "active"
            },
            {
                categoryName: "Digital Marketing",
                description: "Digital marketing related prompts",
                image: "",
                status: "active"
            },
            {
                categoryName: "Education",
                description: "Educational related prompts",
                image: "",
                status: "inactive"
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
