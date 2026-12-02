import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Product } from '../models/Product.js';
import { SEED_PRODUCTS } from './seedData.js';

export async function ensureSeededProducts() {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(SEED_PRODUCTS);
  }
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}`) {
  connectDB()
    .then(async () => {
      await Product.deleteMany({});
      await Product.insertMany(SEED_PRODUCTS);
      console.log(`Seeded ${SEED_PRODUCTS.length} LUXE THREADS products.`);
      await mongoose.disconnect();
    })
    .catch((err) => {
      console.error('Seed error:', err);
      process.exit(1);
    });
}
