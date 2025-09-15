const commentService = require("../services/commentService");

// Create a new comment on a post
const createComment = async (req, res) => {
  try {
    const { id: userId, pid: postId } = req.params;
    const commentData = req.body;

    const savedComment = await commentService.createComment(
      userId,
      postId,
      commentData
    );
    res.status(201).json(savedComment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get all comments for a post
const getComments = async (req, res) => {
  try {
    const { id: userId, pid: postId } = req.params;
    const comments = await commentService.getComments(userId, postId);
    res.json(comments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Update an existing comment
const updateComment = async (req, res) => {
  try {
    const { id: userId, pid: postId, cid: commentId } = req.params;
    const updatedData = req.body;

    const updatedComment = await commentService.updateComment(
      userId,
      postId,
      commentId,
      updatedData
    );
    res.json(updatedComment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Delete a comment
const deleteComment = async (req, res) => {
  try {
    const { id: userId, pid: postId, cid: commentId } = req.params;

    await commentService.deleteComment(userId, postId, commentId);
    res.json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  createComment,
  getComments,
  updateComment,
  deleteComment,
};
