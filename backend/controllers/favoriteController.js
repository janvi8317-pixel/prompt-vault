const Favorite = require("../models/Favorite");
const Prompt = require("../models/Prompt");
const asyncHandler = require("../utils/asyncHandler");

// ADD FAVORITE
const addFavorite = asyncHandler(async (req, res) => {

    const { promptId } = req.body;

    const prompt = await Prompt.findOne({
        _id: promptId,
        visibility: { $in: ["public", "Public"] },
        status: { $in: ["active", "Active"] }
    });

    if (!prompt) {
        return res.status(404).json({
            message: "Public prompt not found"
        });
    }

    const exists = await Favorite.findOne({
        userId: req.user._id,
        promptId
    });

    if (exists) {
        return res.status(400).json({
            message: "Already added to favorites"
        });
    }

    const favorite = await Favorite.create({
        userId: req.user._id,
        promptId
    });

    res.status(201).json({
        message: "Added to favorites",
        data: favorite
    });
});

// GET FAVORITES
const getFavorites = asyncHandler(async (req, res) => {

    const favorites = await Favorite.find({
        userId: req.user._id
    })
        .populate({
            path: "promptId",
            populate: [
                { path: "categoryId", select: "categoryName" },
                { path: "tags", select: "tagName" }
            ]
        });

    res.json({
        count: favorites.length,
        data: favorites
    });
});

// REMOVE FAVORITE
const removeFavorite = asyncHandler(async (req, res) => {

    const favorite = await Favorite.findOneAndDelete({
        _id: req.params.id,
        userId: req.user._id
    });

    if (!favorite) {
        return res.status(404).json({
            message: "Favorite not found"
        });
    }

    res.json({
        message: "Removed from favorites"
    });
});

module.exports = {
    addFavorite,
    getFavorites,
    removeFavorite
};
