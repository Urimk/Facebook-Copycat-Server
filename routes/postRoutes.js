const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const authMiddleware = require('../authMiddleware');

// Fetch posts based on userId and JWT if they're friends
router.get('/', authMiddleware.verifyToken, postController.getPosts);

// Create a new post for a user
router.post('/:id/posts/', authMiddleware.verifyToken, postController.createPost);

// Update an existing post
router.patch('/:id/posts/:pid', authMiddleware.verifyToken, postController.updatePost);

// Delete a post
router.delete('/:id/posts/:pid', authMiddleware.verifyToken, postController.deletePost);

module.exports = router;
