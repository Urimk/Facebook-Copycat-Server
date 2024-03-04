const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    postId: { type: Number, required: true, unique: true },
    likes: { type: Number, default: 0 },
    shares: { type: Number, default: 0 },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    content: { type: String, required: true },
    authorPfp: { type: String },
    img: { type: String },
    postTime: { type: Date, default: Date.now },
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }],
    edited: { type: Boolean, default: false },
});

const Post = mongoose.model('Post', postSchema);

module.exports = Post;
