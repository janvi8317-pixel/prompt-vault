const Tag = require("../models/Tag");
const asyncHandler = require("../utils/asyncHandler");

// ADD TAG
const addTag = asyncHandler(async (req, res) => {

    const { tagName, description = "" } = req.body;

    const exists = await Tag.findOne({ tagName });

    if (exists) {
        return res.status(400).json({
            message: "Tag already exists"
        });
    }

    const tag = await Tag.create({
        tagName,
        description
    });

    res.status(201).json({
        message: "Tag added successfully",
        data: tag
    });
});

// GET ALL TAGS
const getTags = asyncHandler(async (req, res) => {

    const filter = req.user?.role === "admin" && req.query.activeOnly !== "true"
        ? {}
        : { status: { $in: ["active", "Active"] } };
    const tags = await Tag.find(filter).sort({ createdAt: -1 });

    res.json({
        count: tags.length,
        data: tags
    });
});

// GET SINGLE TAG
const getTagById = asyncHandler(async (req, res) => {

    const tag = await Tag.findById(req.params.id);

    if (!tag) {
        return res.status(404).json({
            message: "Tag not found"
        });
    }

    res.json({ data: tag });
});

// UPDATE TAG
const updateTag = asyncHandler(async (req, res) => {

    const tag = await Tag.findById(req.params.id);

    if (!tag) {
        return res.status(404).json({
            message: "Tag not found"
        });
    }

    if (req.body.tagName !== undefined) {
        tag.tagName = req.body.tagName;
    }

    if (req.body.description !== undefined) {
        tag.description = req.body.description;
    }

    if (req.body.status !== undefined) {
        tag.status = req.body.status;
    }

    await tag.save();

    res.json({
        message: "Tag updated successfully",
        data: tag
    });
});

// DELETE TAG
const deleteTag = asyncHandler(async (req, res) => {

    const tag = await Tag.findById(req.params.id);

    if (!tag) {
        return res.status(404).json({
            message: "Tag not found"
        });
    }

    tag.status = "inactive";
    await tag.save();

    res.json({
        message: "Tag deactivated successfully"
    });
});

module.exports = {
    addTag,
    getTags,
    getTagById,
    updateTag,
    deleteTag
};
