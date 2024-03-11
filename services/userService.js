const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const { secret } = require('../authMiddleware');

// Counter for generating unique user IDs
let userIdCounter = 1;

// Create a new user
const createUser = async ({ userName, userPfp, userNick, userPass }) => {
  try {
    // Check if the userName already exists
    const existingUser = await User.findOne({ userName });
    if (existingUser) {
      throw new Error('User with the given userName already exists');
    }

    let userId;
    let existingID;
    
    // Keep incrementing userIdCounter until a unique ID is found
    do {
      userId = userIdCounter++;
      // Check if the userId already exists
      existingID = await User.findOne({ userId });
    } while (existingID);

    // Create a new user with a generated ID
    const newUser = new User({
      userName,
      userPfp,
      userNick,
      userId: userIdCounter, // Use the counter for generating a unique ID
      userPass,
    });

    // Save the user to the database
    const savedUser = await newUser.save();

    return savedUser;
  } catch (error) {
    throw error;
  }
};

// User login and token generation
const loginUser = async ({ userName, userPass }) => {
  try {
    // Check if the user exists
    const user = await User.findOne({ userName });
    if (!user || user.userPass !== userPass) {
      throw new Error('Invalid credentials');
    }

    // Generate a JWT
    const token = jwt.sign({ userId: user.userId }, secret , { expiresIn: '1h' });

    return { token };
  } catch (error) {
    throw error;
  }
};

// Fetch user details by ID
const getUserById = async (userId) => {
  try {
    // Fetch user details by ID
    const user = await User.findOne({ userId }).populate('friends', 'userName userPfp');
    if (!user) {
      throw new Error('User not found');
    }

    // Ensure friends and friendRequests are initialized as empty arrays
    if (!user.friends) {
      user.friends = [];
    }

    if (!user.friendRequests) {
      user.friendRequests = [];
    }

    return user;
  } catch (error) {
    throw error;
  }
};


// Update user details by ID
const updateUser = async (userId, updatedDetails) => {
  try {
    // Update user details by ID
    const updatedUser = await User.findOneAndUpdate({ userId }, updatedDetails, { new: true });
    if (!updatedUser) {
      throw new Error('User not found');
    }

    return updatedUser;
  } catch (error) {
    throw error;
  }
};

// Delete a user by ID
const deleteUser = async (userId) => {
  try {
    // Delete user by ID
    const deletedUser = await User.findOneAndDelete({ userId });
    if (!deletedUser) {
      throw new Error('User not found');
    }

    return { message: 'User deleted successfully' };
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createUser,
  loginUser,
  getUserById,
  updateUser,
  deleteUser,
};
