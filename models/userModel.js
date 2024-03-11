const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userName: { type: String, required: true },
    userPfp: { type: String },
    userNick: { type: String },
    userId: { type: Number, required: true, unique: true },
    userPass: { type: String, required: true },
    friends: { type: [mongoose.Schema.Types.Number], default: [] },
    friendRequests: { type: [mongoose.Schema.Types.Number], default: [] },
    posts: { type: [mongoose.Schema.Types.ObjectId], ref: 'Post', default: [] },
});

const User = mongoose.model('User', userSchema);

module.exports = User;
