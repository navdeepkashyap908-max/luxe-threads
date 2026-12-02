import { Router } from 'express';
import { body, query } from 'express-validator';
import { NewsletterSubscriber } from '../models/NewsletterSubscriber.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();

router.post(
  '/newsletter',
  [body('email').isEmail().normalizeEmail().withMessage('Valid email is required.'), handleValidation],
  async (req, res, next) => {
    try {
      const { email } = req.body;
      const existing = await NewsletterSubscriber.findOne({ email });
      if (!existing) {
        await NewsletterSubscriber.create({ email });
      }
      return res.status(201).json({
        message: 'Welcome to the LUXE THREADS Private Client List.',
        email,
      });
    } catch (err) {
      return next(err);
    }
  }
);

router.get(
  '/delivery/check',
  [
    query('pincode')
      .trim()
      .matches(/^[1-9][0-9]{5}$/)
      .withMessage('Please enter a valid 6-digit Indian PIN code.'),
    handleValidation,
  ],
  (req, res) => {
    const pincode = req.query.pincode;
    return res.json({
      serviceable: true,
      codAvailable: true,
      pincode,
      message: `Express Delivery to ${pincode} by Thursday, 4 Dec · Free Shipping & COD Available`,
    });
  }
);

export default router;
