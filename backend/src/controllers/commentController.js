const Comment = require("../models/Comment");

// CREATE COMMENT

exports.createComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      text: req.body.text,

      task: req.body.taskId,

      user: req.user.id,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET COMMENTS OF TASK

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      task: req.params.taskId,
    }).populate("user", "name email");

    res.json(comments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
