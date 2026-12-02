import { Router } from 'express';
import { body, param } from 'express-validator';
import { Task } from '../models/Task.js';
import { requireAuth } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();
router.use(requireAuth);

router.get('/', async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = { userId: req.user.id };
    if (status) filter.status = String(status);
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.json({ tasks });
  } catch (err) {
    return next(err);
  }
});

router.post(
  '/',
  [
    body('title').trim().isLength({ min: 1, max: 140 }).withMessage('Task title is required.'),
    body('description').optional().trim().isLength({ max: 1000 }),
    body('status').optional().isIn(['pending', 'in_progress', 'completed']),
    body('priority').optional().isIn(['low', 'medium', 'high']),
    body('dueDate').optional().isISO8601().withMessage('dueDate must be a valid ISO date.'),
    handleValidation,
  ],
  async (req, res, next) => {
    try {
      const task = await Task.create({
        userId: req.user.id,
        title: req.body.title,
        description: req.body.description || '',
        status: req.body.status || 'pending',
        priority: req.body.priority || 'medium',
        dueDate: req.body.dueDate || undefined,
      });
      return res.status(201).json({ task });
    } catch (err) {
      return next(err);
    }
  }
);

router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task ID.'), handleValidation],
  async (req, res, next) => {
    try {
      const task = await Task.findOne({ _id: req.params.id, userId: req.user.id });
      if (!task) return res.status(404).json({ error: 'Task not found.' });
      return res.json({ task });
    } catch (err) {
      return next(err);
    }
  }
);

router.patch(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid task ID.'),
    body('title').optional().trim().isLength({ min: 1, max: 140 }),
    body('description').optional().trim().isLength({ max: 1000 }),
    body('status').optional().isIn(['pending', 'in_progress', 'completed']),
    body('priority').optional().isIn(['low', 'medium', 'high']),
    body('dueDate').optional().isISO8601(),
    handleValidation,
  ],
  async (req, res, next) => {
    try {
      const updates = {};
      for (const key of ['title', 'description', 'status', 'priority', 'dueDate']) {
        if (req.body[key] !== undefined) updates[key] = req.body[key];
      }
      const task = await Task.findOneAndUpdate(
        { _id: req.params.id, userId: req.user.id },
        { $set: updates },
        { new: true, runValidators: true }
      );
      if (!task) return res.status(404).json({ error: 'Task not found.' });
      return res.json({ task });
    } catch (err) {
      return next(err);
    }
  }
);

router.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task ID.'), handleValidation],
  async (req, res, next) => {
    try {
      const deleted = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
      if (!deleted) return res.status(404).json({ error: 'Task not found.' });
      return res.json({ message: 'Task deleted.', id: req.params.id });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
