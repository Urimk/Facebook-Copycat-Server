const User = require('../models/userModel');
const { getUserById } = require('./userService');

// Fetch user's friends
const getFriends = async (userId, otherUserId) => {
  try {
    // Fetch user by userId
    const user = await getUserById(userId);
    if (!user) {
      throw { status: 404, message: 'User not found' };
    }

    // Check if otherUserId is a friend of userId or if it is userId
    if (otherUserId === userId || user.friends.some(friend => friend.userId === otherUserId)) {
      // Manually fetch friends of otherUserId
      const otherUser = await getUserById(otherUserId)
      if (!otherUser) {
        throw { status: 404, message: 'Other user not found' };
      }

      // Retrieve detailed friend information
      const friendDetails = await User.find({ _id: { $in: otherUser.friends } }, 'userId userName userPfp').lean();

      return friendDetails;
    } else {
      throw { status: 403, message: 'Permission denied - not a friend' };
    }
  } catch (error) {
    throw error;
  }
};


// Add a friend request
const addFriend = async (userId, friendId) => {
  try {
    const user = await getUserById(userId);
    const friend = await getUserById(friendId);

    if (!user || !friend) {
      throw { status: 404, message: 'User or friend not found' };
    }

    // Check if friend request already sent
    if (friend.friendRequests.indexOf(userId) !== -1) {
      throw { status: 400, message: 'Friend request already sent to this user' };
    }
    // Check if the friend request recipient is already a friend
    if (user.friends.indexOf(friendId) !== -1) {
      throw { status: 400, message: 'User is already friends with this user' };
    }

    friend.friendRequests.push(userId);

    await friend.save();

    return { message: 'Friend request sent successfully' };
  } catch (error) {
    throw error;
  }
};

// Confirm a friend request
const confirmFriendRequest = async (userId, friendId) => {
  try {
    // Fetch the user by userId
    const user = await getUserById(userId);
    const friend = await getUserById(friendId);

    if (!user) {
      throw { status: 404, message: 'User not found' };
    }

    // Check if friendId is present in the friendRequests array
    if (!user.friendRequests || user.friendRequests.indexOf(friendId) === -1) {
      throw { status: 400, message: 'Friend request not found' };
    }

    // Remove friend request
    user.friendRequests = user.friendRequests.filter((requestId) => requestId !== friendId);

    // Ensure that user.friends is defined
    if (!user.friends) {
      user.friends = [];
    }

    // Check if friendId is not already in user's friends
    if (user.friends.indexOf(friendId) === -1) {
      user.friends.push(friendId);
      friend.friends.push(userId);
    }

    user.friendRequests.pop(friendId);

    // Save the changes
    await user.save();
    await friend.save();

    return { message: 'Friend request confirmed successfully' };
  } catch (error) {
    throw error;
  }
};

// Remove a friend
const removeFriend = async (userId, friendId) => {
  try {
    const user = await getUserById(userId);
    const friend = await getUserById(friendId);

    if (!user || !friend) {
      throw { status: 404, message: 'User or friend not found' };
    }

    // Check if friendId is present in user's friends
    const friendIndex = user.friends.indexOf(friendId);
    if (friendIndex === -1) {
      throw { status: 400, message: 'User is not friends with this user' };
    }

    user.friends.splice(friendIndex, 1);
    
    // Check if userId is present in friend's friends
    const userIndex = friend.friends.indexOf(userId);
    if (userIndex !== -1) {
      friend.friends.splice(userIndex, 1);
    }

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
