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
      status: "active",
      visibility: "public"
    };

    // Search by Title or Prompt Text
    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { promptText: { $regex: keyword, $options: "i" } }
      ];
    }

    // Filter by Category
    if (categoryId) {
      filter.categoryId = categoryId;
    }

    // Filter by Tag
    if (tag) {
      filter.tags = {
        $regex: tag,
        $options: "i"
      };
    }

    const prompts = await Prompt.find(filter)
      .populate("userId", "name")
      .populate("categoryId", "categoryName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: prompts.length,
      prompts
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { searchPrompts };