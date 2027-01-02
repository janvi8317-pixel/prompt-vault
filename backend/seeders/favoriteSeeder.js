

require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const mongoose = require("mongoose");

const connectDB = require("../config/db");
const Favorite = require("../models/Favorite");
const User = require("../models/User");
const Prompt = require("../models/Prompt");

const favoriteSeeder = async () => {
    try {
        await connectDB();

        // Get Users and Prompts
        const users = await User.find();
        const prompts = await Prompt.find();

        // Check data availability
        if (users.length === 0) {
            throw new Error("Please run User Seeder first");
        }

        if (prompts.length === 0) {
            throw new Error("Please run Prompt Seeder first");
        }

        // Delete old favorites
        await Favorite.deleteMany({});

        // Insert Favorite Data
        await Favorite.insertMany([
            {
                userId: users[0]._id,
                promptId: prompts[0]._id
            },
            {
                userId: users[0]._id,
                promptId: prompts[1]._id
            },
            {
                userId: users[0]._id,
                promptId: prompts[2]._id
            }
        ]);

        console.log("Favorite Seeder Successfully Completed");

    } catch (error) {
        console.log("Favorite Seeder Error:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

favoriteSeeder();
