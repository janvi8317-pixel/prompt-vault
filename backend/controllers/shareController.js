const Prompt = require("../models/Prompt");

// Share Prompt
const sharePrompt = async (req, res) => {
  try {
    const { id } = req.params;

    const prompt = await Prompt.findById(id);

    if (!prompt || prompt.status !== "active") {
      return res.status(404).json({
        message: "Prompt not found"
      });
    }

    if (prompt.visibility !== "public") {
      return res.status(403).json({
        message: "Only public prompts can be shared"
      });
    }

    const shareLink = `${process.env.FRONTEND_URL}/prompt/${prompt._id}`;

    res.status(200).json({
      message: "Prompt share link generated successfully",
      shareLink
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  sharePrompt
};