const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const authMiddleware = require('../authMiddleware');

// Fetch posts based on userId and JWT if they're friends
router.get('/', authMiddleware.verifyToken, postController.getPosts);

// Create a new post for a user
router.post('/', authMiddleware.verifyToken, postController.createPost);

// Update an existing post
router.patch('/:pid', authMiddleware.verifyToken, postController.updatePost);

// Delete a post
router.delete('/:pid', authMiddleware.verifyToken, postController.deletePost);

module.exports = router;
