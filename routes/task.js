const express = require('express');
const Task = require('../models/Task');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Создать задачу
router.post('/', auth, async (req, res) => {
    const { title, description } = req.body;
    const task = await Task.create({ title, description, user: req.user.id });
    res.status(201).json(task);
});

// Получить задачи с фильтрами
router.get('/', auth, async (req, res) => {
    const { completed, search, page = 1, limit = 10, sort = '-createdAt' } = req.query;

    const query = { user: req.user.id };
    if (completed !== undefined) query.completed = completed === 'true';
    if (search) query.title = { $regex: search, $options: 'i' };

    const tasks = await Task.find(query)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(Number(limit));

    const total = await Task.countDocuments(query);

    res.json({
        tasks,
        pagination: {
            total,
            page: Number(page),
            pages: Math.ceil(total / limit)
        }
    });
});

// Получить одну задачу
router.get('/:id', auth, async (req, res) => {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ message: 'Задача не найдена' });
    res.json(task);
});

// Обновить задачу
router.put('/:id', auth, async (req, res) => {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ message: 'Задача не найдена' });

    Object.assign(task, req.body);
    await task.save();
    res.json(task);
});

// Удалить задачу
router.delete('/:id', auth, async (req, res) => {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ message: 'Задача не найдена' });
    res.json({ message: 'Задача удалена' });
});

module.exports = router;