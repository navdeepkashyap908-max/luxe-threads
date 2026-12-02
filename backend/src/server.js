import 'dotenv/config';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';
import { ensureSeededProducts } from './seed/seedProducts.js';

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  try {
    await connectDB();
    await ensureSeededProducts();
    const app = createApp();
    app.listen(PORT, () => {
      console.log(`LUXE THREADS API listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

start();
