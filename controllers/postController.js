const postService = require('../services/postService');

const getPosts = async (req, res) => {
  try {
    const userId = req.headers.userid; 
    const posts = await postService.getPosts(userId);

    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).json({ error: 'Internal Server Error' });
  }
};

const getAllPosts = async (req, res) => {
  try {
    const userId = req.userId;; 
    const allPosts = await postService.getAllPosts(userId);

    res.json(allPosts);
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).json({ error: 'Internal Server Error' });
  }
};



const createPost = async (req, res) => {
  try {
    const id = req.userId;
    const content = req.body.content;
    const img = req.body.img;
    const post = await postService.createPost(id, content, img);
    res.status(201).json(post);
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).json({ error: 'Internal Server Error' });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id, pid } = req.params;
    const { content, img, edited } = req.body;
    const updatedPost = await postService.updatePost(id, pid, content, img, edited);
    res.json(updatedPost);
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).json({ error: 'Internal Server Error' });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id, pid } = req.params;
    await postService.deletePost(id, pid);
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).json({ error: 'Internal Server Error' });
  }
};

module.exports = {
  getPosts,
  createPost,
  updatePost,
  deletePost,
  getAllPosts,
};
