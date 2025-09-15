const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const authMiddleware = require("../authMiddleware");

// Fetch posts based on userId and JWT if they're friends
router.get("/", authMiddleware.verifyToken, postController.getPosts);

// Create a new comment on a post
router.post(
  "/:id/posts/:pid/comments",
  authMiddleware.verifyToken,
  commentController.createComment
);

// get all comments for a post
router.get(
  "/:id/posts/:pid/comments",
  authMiddleware.verifyToken,
  commentController.getComments
);

// update a comment
router.patch(
  "/:id/posts/:pid/comments/:cid",
  authMiddleware.verifyToken,
  commentController.updateComment
);

// delete a comment
router.delete(
  "/:id/posts/:pid/comments/:cid",
  authMiddleware.verifyToken,
  commentController.deleteComment
);

module.exports = router;
