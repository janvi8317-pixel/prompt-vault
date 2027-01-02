const Contact = require("../models/Contact");
const asyncHandler = require("../utils/asyncHandler");

// SUBMIT CONTACT
const createContact = asyncHandler(async (req, res) => {

    const {
        name,
        email,
        subject,
        message
    } = req.body;

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
        return res.status(400).json({ message: "Name, email, subject, and message are required" });
    }

    const contact = await Contact.create({
        name,
        email,
        subject,
        message
    });

    res.status(201).json({
        message: "Message sent successfully",
        data: contact
    });
});

// ADMIN GET CONTACTS
const getContacts = asyncHandler(async (req, res) => {

    const contacts = await Contact.find()
        .sort({ createdAt: -1 });

    res.json({
        count: contacts.length,
        data: contacts
    });
});

// ADMIN REPLY
const replyContact = asyncHandler(async (req, res) => {

    const { reply } = req.body;

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        return res.status(404).json({
            message: "Contact message not found"
        });
    }

    contact.reply = reply;
    contact.status = "replied";

    await contact.save();

    res.json({
        message: "Reply saved successfully",
        data: contact
    });
});

// UPDATE CONTACT STATUS
const updateContactStatus = asyncHandler(async (req, res) => {

    const { status } = req.body;

    if (!["pending", "replied", "closed"].includes(status)) {
        return res.status(400).json({
            message: "Invalid contact status"
        });
    }

    const contact = await Contact.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
    );

    if (!contact) {
        return res.status(404).json({
            message: "Contact not found"
        });
    }

    res.json({
        message: "Contact status updated",
        data: contact
    });
});

module.exports = {
    createContact,
    getContacts,
    replyContact,
    updateContactStatus
};
