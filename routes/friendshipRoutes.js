const express = require('express');
const router = express.Router();
const friendController = require('../controllers/friendController');
const authMiddleware = require('../authMiddleware');

// Fetch user's friends
router.get('/:id/friends', friendController.getFriends);

// Add a friend
router.post('/:id/friends', authMiddleware.verifyToken ,friendController.addFriend);

// Confirm a friend request
router.patch('/:id/friends/:fid', friendController.confirmFriendRequest);

// Remove a friend
router.delete('/:id/friends/:fid', friendController.removeFriend);

module.exports = router;
