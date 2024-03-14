const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const postController = require('../controllers/postController');
const authMiddleware = require('../authMiddleware');

// User registration
router.post('/', userController.createUser);

// User login and token generation
router.post('/tokens', userController.loginUser);

// Fetch user details by ID
router.get('/:id', userController.getUserById);

// Update user details by ID
router.patch('/:id', userController.updateUser);

// Delete a user by ID
router.delete('/:id', userController.deleteUser);

// Get all of the user's posts
router.get('/:id/posts/', authMiddleware.verifyToken, postController.getAllPosts);

// Create a new post for a user
router.post('/:id/posts/', authMiddleware.verifyToken, postController.createPost);

// Update an existing post
router.patch('/:id/posts/:pid', authMiddleware.verifyToken, postController.updatePost);

// Delete a post
router.delete('/:id/posts/:pid', authMiddleware.verifyToken, postController.deletePost);
  

module.exports = router;
