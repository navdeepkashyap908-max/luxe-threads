import { Router } from 'express';
import { body } from 'express-validator';
import { User } from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();
router.use(requireAuth);

router.get('/', async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found.' });
    return res.json({ wishlist: user.wishlist });
  } catch (err) {
    return next(err);
  }
});

router.post(
  '/toggle',
  [body('productSlug').trim().notEmpty().withMessage('productSlug is required.'), handleValidation],
  async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ error: 'User not found.' });

      const { productSlug } = req.body;
      const exists = user.wishlist.includes(productSlug);
      user.wishlist = exists
        ? user.wishlist.filter((slug) => slug !== productSlug)
        : [...user.wishlist, productSlug];

      await user.save();
      return res.json({ wishlist: user.wishlist, wishlisted: !exists });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
