const express = require('express');
const User = require('../models/User');
const { auth, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Получить текущего пользователя
router.get('/me', auth, async (req, res) => {
    const user = await User.findById(req.user.id).select('-password -refreshToken');
    res.json(user);
});

// Обновить email
router.put('/me', auth, async (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email обязателен' });

    const user = await User.findByIdAndUpdate(req.user.id, { email }, { new: true }).select('-password -refreshToken');
    res.json(user);
});

// Получить всех пользователей (только ADMIN)
router.get('/', auth, adminOnly, async (req, res) => {
    const users = await User.find().select('-password -refreshToken');
    res.json(users);
});

module.exports = router;