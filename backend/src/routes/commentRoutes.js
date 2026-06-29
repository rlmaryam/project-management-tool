const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createComment,

  getComments,
} = require("../controllers/commentController");

router.post("/", protect, createComment);

router.get("/:taskId", protect, getComments);

module.exports = router;
