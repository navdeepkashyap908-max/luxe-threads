import { Router } from 'express';
import { body, param } from 'express-validator';
import { Product } from '../models/Product.js';
import { requireAuth } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';
import { User } from '../models/User.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { tab, q, department } = req.query;
    const filter = {};

    if (tab && tab !== 'new-arrivals') {
      filter.tabs = String(tab);
    }
    if (department) {
      filter.department = String(department).toLowerCase();
    }
    if (q && String(q).trim()) {
      const regex = new RegExp(String(q).trim(), 'i');
      filter.$or = [{ name: regex }, { category: regex }, { description: regex }];
    }

    const products = await Product.find(filter).sort({ createdAt: 1 });
    return res.json({ products });
  } catch (err) {
    return next(err);
  }
});

router.get(
  '/:slug',
  [param('slug').trim().notEmpty(), handleValidation],
  async (req, res, next) => {
    try {
      const product = await Product.findOne({ slug: req.params.slug });
      if (!product) {
        return res.status(404).json({ error: 'Product not found.' });
      }
      return res.json({ product });
    } catch (err) {
      return next(err);
    }
  }
);

router.post(
  '/:slug/reviews',
  requireAuth,
  [
    param('slug').trim().notEmpty(),
    body('rating').isFloat({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5.'),
    body('quote').trim().isLength({ min: 5, max: 600 }).withMessage('Review text is required.'),
    handleValidation,
  ],
  async (req, res, next) => {
    try {
      const product = await Product.findOne({ slug: req.params.slug });
      if (!product) {
        return res.status(404).json({ error: 'Product not found.' });
      }
      const user = await User.findById(req.user.id);
      const review = {
        author: user ? user.name : req.user.email,
        rating: Number(req.body.rating),
        quote: req.body.quote,
        meta: 'Verified Patron',
        userId: req.user.id,
      };
      product.reviews.unshift(review);
      product.reviewCount = (product.reviewCount || 0) + 1;
      await product.save();
      return res.status(201).json({ review: product.reviews[0], reviews: product.reviews });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
