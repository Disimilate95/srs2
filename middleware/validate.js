const { z } = require('zod');

// Схема регистрации
const registerSchema = z.object({
    email: z.string().email('Неверный формат email'),
    password: z.string().min(6, 'Пароль должен содержать минимум 6 символов')
});

// Схема логина
const loginSchema = z.object({
    email: z.string().email('Неверный формат email'),
    password: z.string().min(1, 'Пароль обязателен')
});

// Схема создания задачи
const createTaskSchema = z.object({
    title: z.string().min(1, 'Название задачи обязательно'),
    description: z.string().optional()
});

// Схема обновления задачи
const updateTaskSchema = z.object({
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    completed: z.boolean().optional()
});

// Схема обновления email
const updateEmailSchema = z.object({
    email: z.string().email('Неверный формат email')
});

const validate = (schema) => {
    return (req, res, next) => {
        try {
            schema.parse(req.body);
            next();
        } catch (error) {
            const errors = error.errors.map(err => ({
                field: err.path[0],
                message: err.message
            }));
            return res.status(400).json({ 
                message: 'Ошибка валидации', 
                errors 
            });
        }
    };
};

module.exports = {
    validate,
    registerSchema,
    loginSchema,
    createTaskSchema,
    updateTaskSchema,
    updateEmailSchema
};