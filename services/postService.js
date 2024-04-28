const Post = require('../models/postModel');
const User = require('../models/userModel');
const { getUserById } = require('./userService');
const { allowPost } = require('./bloomService');

// Counter for generating unique post IDs
let postIdCounter = 1;

const getPosts = async (userId) => {
  try {
    const user = await getUserById(userId);
    if (!user) {
      throw { status: 404, error: 'User not found' };
    }

    const friendIds = user.friends ? user.friends : [];
    let posts = [];

    // Fetch posts from friends' posts lists
    for (const friendId of friendIds) {
      const friend = await getUserById(friendId);
      if (friend && friend.posts && friend.posts.length > 0) {
        const friendPosts = await Post.find({ postId: { $in: friend.posts } });
        posts = posts.concat(friendPosts);
      }
    }

    // Include user's own posts in posts list
    const userPosts = await Post.find({ authorId: userId })
      .sort({ postTime: -1 })
      .limit(20);
    
    posts = posts.concat(userPosts);

    // Additionally, get 5 latest posts of users who are not friends
    const nonFriendPosts = await Post.find({ authorId: { $nin: [...friendIds, userId] } })
      .sort({ postTime: -1 })
      .limit(5);
    
    posts = posts.concat(nonFriendPosts);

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
    if (!await allowPost(content)) {
      throw { status: 403, error: 'Url not allowed'};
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

    // Add the postId to the user's list of posts
    user.posts.push(postId);
    await user.save();

    const savedPost = await newPost.save();
    return savedPost;
  } catch (error) {
    throw error;
  }
};


const updatePost = async (requesterId, postId, content, img, edited) => {
  try {
    // Update post details by ID
    if (!await allowPost(content)) {
      throw { status: 403, error: 'Url not allowed'};
    }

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
