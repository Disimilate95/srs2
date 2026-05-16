const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER' },
    refreshToken: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);