const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const authMiddleware = require('../authMiddleware');

// Fetch posts based on userId and JWT if they're friends
router.get('/', authMiddleware.verifyToken, postController.getPosts);

module.exports = router;
