const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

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
  
  

module.exports = router;
