const Prompt = require("../models/Prompt");

// Search and Filter Prompts
const searchPrompts = async (req, res) => {
  try {
    const {
      keyword,
      categoryId,
      tag,
      visibility
    } = req.query;

    const filter = {
      status: { $in: ["active", "Active"] },
      visibility: { $in: ["public", "Public"] }
    };

    // Search by Title or Prompt Text
    if (keyword) {
      const safeKeyword = String(keyword).slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { title: { $regex: safeKeyword, $options: "i" } },
        { description: { $regex: safeKeyword, $options: "i" } },
        { promptText: { $regex: safeKeyword, $options: "i" } }
      ];
    }

    // Filter by Category
    if (categoryId) {
      filter.categoryId = categoryId;
    }

    // Filter by Tag
    if (tag) {
      filter.tags = tag;
    }

    const prompts = await Prompt.find(filter)
      .populate("userId", "name")
      .populate("categoryId", "categoryName")
      .populate("tags", "tagName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: prompts.length,
      prompts,
      data: prompts
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { searchPrompts };
