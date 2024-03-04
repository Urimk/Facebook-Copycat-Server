const User = require('../models/userModel');

// Fetch user's friends
const getFriends = async (userId) => {
  try {
    const user = await User.findById(userId).populate('friends', 'userId userName userPfp');
    if (!user) {
      throw { status: 404, message: 'User not found' };
    }
    return user.friends;
  } catch (error) {
    throw error;
  }
};

// Add a friend
const addFriend = async (userId, friendId) => {
  try {
    const user = await User.findById(userId);
    const friend = await User.findById(friendId);

    if (!user || !friend) {
      throw { status: 404, message: 'User or friend not found' };
    }

    if (user.friends.includes(friendId)) {
      throw { status: 400, message: 'User is already friends with this user' };
    }

    user.friends.push(friendId);
    friend.friends.push(userId);

    await user.save();
    await friend.save();

    return { message: 'Friend added successfully' };
  } catch (error) {
    throw error;
  }
};

// Confirm a friend request
const confirmFriendRequest = async (userId, friendId) => {
  try {
    const user = await User.findById(userId);

    if (!user) {
      throw { status: 404, message: 'User not found' };
    }

    if (!user.friendRequests.includes(friendId)) {
      throw { status: 400, message: 'Friend request not found' };
    }

    // Remove friend request
    user.friendRequests = user.friendRequests.filter((requestId) => requestId !== friendId);

    // Add user to friends
    user.friends.push(friendId);

    await user.save();

    return { message: 'Friend request confirmed successfully' };
  } catch (error) {
    throw error;
  }
};

// Remove a friend
const removeFriend = async (userId, friendId) => {
  try {
    const user = await User.findById(userId);
    const friend = await User.findById(friendId);

    if (!user || !friend) {
      throw { status: 404, message: 'User or friend not found' };
    }

    if (!user.friends.includes(friendId)) {
      throw { status: 400, message: 'User is not friends with this user' };
    }

    user.friends = user.friends.filter((id) => id !== friendId);
    friend.friends = friend.friends.filter((id) => id !== userId);

    await user.save();
    await friend.save();

    return { message: 'Friend removed successfully' };
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getFriends,
  addFriend,
  confirmFriendRequest,
  removeFriend,
};
