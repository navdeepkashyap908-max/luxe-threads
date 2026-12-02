import 'dotenv/config';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';
import { ensureSeededProducts } from './seed/seedProducts.js';

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  const mongod = await MongoMemoryServer.create();
  await connectDB(mongod.getUri());
  await ensureSeededProducts();

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`LUXE THREADS API (in-memory MongoDB) listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start in-memory dev server:', err);
  process.exit(1);
});
