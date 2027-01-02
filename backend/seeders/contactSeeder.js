
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Contact = require("../models/Contact");

const contactSeeder = async () => {
    try {
        await connectDB();

        await Contact.deleteMany({});

        await Contact.insertMany([
            {
                name: "janvi vaghela",
                email: "janvi@gmail.com",
                subject: "Login Problem",
                message: "I am unable to login to my account.",
                status: "pending",
                reply: ""
            },
            {
                name: "bhavika parmar",
                email: "bhavika@gmail.com",
                subject: "Account Issue",
                message: "I need help with my account.",
                status: "replied",
                reply: "Your account issue has been resolved."
            },
            {
                name: "khushi patel",
                email: "khushi@gmail.com",
                subject: "Prompt Not Working",
                message: "My saved prompt is not working properly.",
                status: "pending",
                reply: ""
            },
            {
                name: "tanisha bhas",
                email: "tanisha@gmail.com",
                subject: "Feedback",
                message: "I like your Prompt Vault website.",
                status: "closed",
                reply: "Thank you for your valuable feedback."
            },
            {
                name: "mansi parmar",
                email: "mansi@gmail.com",
                subject: "Support Request",
                message: "Please help me with the website.",
                status: "pending",
                reply: ""
            }
        ]);

        console.log("Contact Seeder Successfully Completed");

    } catch (error) {
        console.log("Contact Seeder Error:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

contactSeeder();
