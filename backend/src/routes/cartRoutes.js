import { Router } from 'express';
import { body, param } from 'express-validator';
import { User } from '../models/User.js';
import { Product } from '../models/Product.js';
import { requireAuth } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();
router.use(requireAuth);

router.get('/', async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found.' });
    const count = user.cart.reduce((sum, item) => sum + item.quantity, 0);
    return res.json({ items: user.cart, count });
  } catch (err) {
    return next(err);
  }
});

router.post(
  '/',
  [
    body('productSlug').trim().notEmpty().withMessage('productSlug is required.'),
    body('color').optional().trim().notEmpty(),
    body('size').optional().trim().notEmpty(),
    body('quantity').optional().isInt({ min: 1, max: 10 }),
    handleValidation,
  ],
  async (req, res, next) => {
    try {
      const { productSlug, color, size, quantity = 1 } = req.body;
      const [user, product] = await Promise.all([
        User.findById(req.user.id),
        Product.findOne({ slug: productSlug }),
      ]);
      if (!user) return res.status(404).json({ error: 'User not found.' });
      if (!product) return res.status(404).json({ error: 'Product not found.' });

      const chosenColor = color || product.colors[0]?.name || 'Deep Black';
      const chosenSize =
        size || product.sizes.find((s) => !s.unavailable)?.label || product.sizes[0]?.label || 'S';

      const existing = user.cart.find(
        (item) =>
          item.productSlug === productSlug &&
          item.color === chosenColor &&
          item.size === chosenSize
      );

      if (existing) {
        existing.quantity = Math.min(10, existing.quantity + Number(quantity));
      } else {
        user.cart.push({
          productSlug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          color: chosenColor,
          size: chosenSize,
          quantity: Number(quantity),
        });
      }

      await user.save();
      const count = user.cart.reduce((sum, item) => sum + item.quantity, 0);
      return res.status(201).json({ items: user.cart, count });
    } catch (err) {
      return next(err);
    }
  }
);

router.patch(
  '/:itemId',
  [
    param('itemId').isMongoId().withMessage('Invalid cart item ID.'),
    body('quantity').isInt({ min: 1, max: 10 }).withMessage('Quantity must be 1-10.'),
    handleValidation,
  ],
  async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ error: 'User not found.' });
      const item = user.cart.id(req.params.itemId);
      if (!item) return res.status(404).json({ error: 'Cart item not found.' });

      item.quantity = Number(req.body.quantity);
      await user.save();
      const count = user.cart.reduce((sum, entry) => sum + entry.quantity, 0);
      return res.json({ items: user.cart, count });
    } catch (err) {
      return next(err);
    }
  }
);

router.delete(
  '/:itemId',
  [param('itemId').isMongoId().withMessage('Invalid cart item ID.'), handleValidation],
  async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ error: 'User not found.' });
      const item = user.cart.id(req.params.itemId);
      if (!item) return res.status(404).json({ error: 'Cart item not found.' });

      item.deleteOne();
      await user.save();
      const count = user.cart.reduce((sum, entry) => sum + entry.quantity, 0);
      return res.json({ items: user.cart, count });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
