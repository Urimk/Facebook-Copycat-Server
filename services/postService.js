const Post = require('../models/postModel');
const User = require('../models/userModel');
const { getUserById } = require('./userService');

// Counter for generating unique post IDs
let postIdCounter = 1;

const getPosts = async (userId) => {
  try {
    const user = await getUserById(userId);
    if (!user) {
      throw { status: 404, error: 'User not found' };
    }

    const friendIds = user.friends ? user.friends.map(friend => friend.userId) : [];

    let posts = [];

    if (friendIds.length > 0) {
      // If there are friends, return 20 posts of friends
      const friendPosts = await Post.find({ authorId: { $in: friendIds } })
        .sort({ postTime: -1 })
        .limit(20);

      // Check if friendPosts is not undefined before concatenating
      if (friendPosts) {
        posts = posts.concat(friendPosts);
      }
    }

    // Additionally, get 5 latest posts of users who are not friends
    const nonFriendPosts = await Post.find({ authorId: { $nin: [...friendIds, userId] } })
      .sort({ postTime: -1 })
      .limit(5);

    // Check if nonFriendPosts is not undefined before concatenating
    if (nonFriendPosts) {
      posts = posts.concat(nonFriendPosts);
    }

    return posts;
  } catch (error) {
    throw error;
  }
};

const getAllPosts = async (userId) => {
  try {
    const user = await getUserById(userId);
    if (!user) {
      throw { status: 404, error: 'User not found' };
    }

    const allPosts = await Post.find({ authorId: userId })
      .sort({ postTime: -1 });

    return allPosts;
  } catch (error) {
    throw error;
  }
};




const createPost = async (userId, content, img) => {
  try {
    const user = await getUserById(userId);
    if (!user) {
      throw { status: 404, error: 'User not found' };
    }

    let postId;
    let existingPost;

    // Keep incrementing postIdCounter until a unique postId is found
    do {
      postId = postIdCounter++;
      // Check if the postId already exists
      existingPost = await Post.findOne({ postId });
    } while (existingPost);

    const newPost = new Post({
      postId,
      authorId: user.userId,
      authorName: user.userName,
      authorPfp: user.userPfp,
      content,
      img,
      postTime: new Date(),
      comments: [],
      edited: false,
    });

    const savedPost = await newPost.save();
    return savedPost;
  } catch (error) {
    throw error;
  }
};


const updatePost = async (requesterId, postId, content, img, edited) => {
  try {
    // Update post details by ID
    const updatedPost = await Post.findOneAndUpdate(
      { postId },
      { $set: { content, img, edited } },
      { new: true }
    );

    if (!updatedPost) {
      throw { status: 404, error: 'Post not found' };
    }

    return updatedPost;
  } catch (error) {
    throw error;
  }
};


const deletePost = async (requesterId, postId) => {
  try {
    // Delete post by ID
    const deletedPost = await Post.findOneAndDelete({ postId });
    if (!deletedPost) {
      throw { status: 404, error: 'Post not found' };
    }

    return { message: 'Post deleted successfully' };
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getPosts,
  createPost,
  updatePost,
  deletePost,
  getAllPosts,
};
