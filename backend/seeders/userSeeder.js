

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("../models/User.js");

dotenv.config({ path: require("path").join(__dirname, "..", ".env") });

const users = [
    {
        name: "janvi",
        email: "janvi@gmail.com",
        password: "janvi123",
        phone: "9925751055",
        profileImage: "",
        role: "user",
        status: "active"
    },
    {
        name: "bhavika",
        email: "bhavika@gmail.com",
        password: "bhavika123",
        phone: "9876543210",
        profileImage: "",
        role: "admin",
        status: "active"
    },
    {
        name: "khushi",
        email: "khushi@gmail.com",
        password: "khushi123",
        phone: "9876543210",
        profileImage: "",
        role: "visitor",
        status: "active"
    }
];

const seedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected!");

        await User.deleteMany({});
        const seededUsers = await Promise.all(users.map(async (user) => ({
            ...user,
            password: await bcrypt.hash(user.password, 12)
        })));
        await User.insertMany(seededUsers);

        console.log("Users inserted successfully!");

    } catch (error) {
        console.log("Seeder Error:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

seedUsers();
