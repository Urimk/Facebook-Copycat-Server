const Post = require('../models/postModel');
const User = require('../models/userModel');
const { getUserById } = require('./userService');

// Counter for generating unique post IDs
let postIdCounter = 1;

const getPosts = async (userId) => {
  try {
    const user = await User.findById(userId).populate('friends', 'userId');
    const friendIds = user.friends.map(friend => friend.userId);
    const posts = await Post.find({ authorId: { $in: [...friendIds, userId] } })
      .sort({ postTime: -1 })
      .limit(20);
    return posts;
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


const updatePost = async (userId, postId, content, img, edited) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw { status: 404, error: 'User not found' };
    }

    const post = await Post.findOne({ _id: postId, authorId: user.userId });
    if (!post) {
      throw { status: 404, error: 'Post not found' };
    }

    post.content = content || post.content;
    post.img = img || post.img;
    post.edited = edited || post.edited;

    const updatedPost = await post.save();
    return updatedPost;
  } catch (error) {
    throw error;
  }
};

const deletePost = async (userId, postId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw { status: 404, error: 'User not found' };
    }

    const post = await Post.findOne({ _id: postId, authorId: user.userId });
    if (!post) {
      throw { status: 404, error: 'Post not found' };
    }

    await post.remove();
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
};
