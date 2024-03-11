const friendService = require('../services/friendService');

// Fetch user's friends
const getFriends = async (req, res) => {
  try {
    const userId = req.headers.userid;
    
    const { id: otherUserId } = req.params;
    
    const friends = await friendService.getFriends(userId, otherUserId);
    
    // Send the friends as a response
    res.json(friends);
  } catch (error) {
    console.error(error);
    const status = error.status || 500;
    res.status(status).json({ error: error.message || 'Internal Server Error' });
  }
};


// Add a friend
const addFriend = async (req, res) => {
  try {
    const id = req.headers.userid;
    
    const { id: fid } = req.params;
    await friendService.addFriend(id, fid);
    res.json({ message: 'Friend request sent successfully' });
  } catch (error) {
    console.error(error);
    const status = error.status || 500;
    res.status(status).json({ error: error.message || 'Internal Server Error' });
  }
};

// Confirm a friend request
const confirmFriendRequest = async (req, res) => {
  try {
    const { id, fid } = req.params;
    await friendService.confirmFriendRequest(id, fid);
    res.json({ message: 'Friend request confirmed successfully' });
  } catch (error) {
    console.error(error);
    const status = error.status || 500;
    res.status(status).json({ error: error.message || 'Internal Server Error' });
  }
};

// Remove a friend
const removeFriend = async (req, res) => {
  try {
    const { id, fid } = req.params;
    await friendService.removeFriend(id, fid);
    res.json({ message: 'Friend removed successfully' });
  } catch (error) {
    console.error(error);
    const status = error.status || 500;
    res.status(status).json({ error: error.message || 'Internal Server Error' });
  }
};

module.exports = {
  getFriends,
  addFriend,
  confirmFriendRequest,
  removeFriend,
};
