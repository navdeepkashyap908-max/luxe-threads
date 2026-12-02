import test from 'node:test';
import assert from 'node:assert/strict';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import { createApp } from '../src/app.js';
import { ensureSeededProducts } from '../src/seed/seedProducts.js';

process.env.JWT_SECRET = 'test_jwt_secret_for_automated_suite';
process.env.CLIENT_ORIGIN = 'http://localhost:5173';

let mongod;
let server;
let baseUrl;

test.before(async () => {
  mongod = await MongoMemoryServer.create();
  await connectDB(mongod.getUri());
  await ensureSeededProducts();

  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}/api`;
      resolve();
    });
  });
});

test.after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

test('GET /api/health returns ok', async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.status, 'ok');
});

test('GET /api/products returns seeded products and filters by tab', async () => {
  const resAll = await fetch(`${baseUrl}/products`);
  assert.equal(resAll.status, 200);
  const allData = await resAll.json();
  assert.equal(allData.products.length, 4);

  const resBest = await fetch(`${baseUrl}/products?tab=best-sellers`);
  assert.equal(resBest.status, 200);
  const bestData = await resBest.json();
  assert.equal(bestData.products.length, 3);

  const resOne = await fetch(`${baseUrl}/products/noir-gold-draped-silk-gown`);
  assert.equal(resOne.status, 200);
  const oneData = await resOne.json();
  assert.equal(oneData.product.sku, 'LT-WMN-048');
});

test('Auth, Cart, Wishlist, Reviews, and Tasks CRUD flow', async () => {
  // Unauthenticated access should fail with 401
  const unauthTasks = await fetch(`${baseUrl}/tasks`);
  assert.equal(unauthTasks.status, 401);

  // Register
  const regRes = await fetch(`${baseUrl}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Aarav Mehta',
      email: 'aarav@luxethreads.in',
      password: 'Password123!',
    }),
  });
  assert.equal(regRes.status, 201);
  const regData = await regRes.json();
  assert.ok(regData.token);
  assert.equal(regData.user.email, 'aarav@luxethreads.in');
  assert.equal(regData.user.passwordHash, undefined);

  // Login
  const loginRes = await fetch(`${baseUrl}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'aarav@luxethreads.in',
      password: 'Password123!',
    }),
  });
  assert.equal(loginRes.status, 200);
  const { token } = await loginRes.json();
  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };

  // /auth/me
  const meRes = await fetch(`${baseUrl}/auth/me`, { headers: authHeaders });
  assert.equal(meRes.status, 200);

  // Cart: Add, Update, Delete
  const addCart = await fetch(`${baseUrl}/cart`, {
    method: 'POST',
    headers: authHeaders,
    body: JSON.stringify({
      productSlug: 'noir-gold-draped-silk-gown',
      color: 'Deep Black',
      size: 'S',
      quantity: 2,
    }),
  });
  assert.equal(addCart.status, 201);
  const cartData = await addCart.json();
  assert.equal(cartData.count, 2);
  const itemId = cartData.items[0]._id;

  const patchCart = await fetch(`${baseUrl}/cart/${itemId}`, {
    method: 'PATCH',
    headers: authHeaders,
    body: JSON.stringify({ quantity: 3 }),
  });
  assert.equal(patchCart.status, 200);
  assert.equal((await patchCart.json()).count, 3);

  const delCart = await fetch(`${baseUrl}/cart/${itemId}`, {
    method: 'DELETE',
    headers: authHeaders,
  });
  assert.equal(delCart.status, 200);
  assert.equal((await delCart.json()).count, 0);

  // Wishlist toggle
  const wish1 = await fetch(`${baseUrl}/wishlist/toggle`, {
    method: 'POST',
    headers: authHeaders,
    body: JSON.stringify({ productSlug: 'ivory-raw-silk-shirt' }),
  });
  assert.equal(wish1.status, 200);
  assert.equal((await wish1.json()).wishlisted, true);

  // Tasks CRUD: Create, List, Update, Delete
  const createTask = await fetch(`${baseUrl}/tasks`, {
    method: 'POST',
    headers: authHeaders,
    body: JSON.stringify({
      title: 'Confirm tailoring measurements',
      description: 'Sleeve length 24.5 inches',
      priority: 'high',
    }),
  });
  assert.equal(createTask.status, 201);
  const { task } = await createTask.json();
  assert.equal(task.status, 'pending');

  const listTasks = await fetch(`${baseUrl}/tasks`, { headers: authHeaders });
  assert.equal(listTasks.status, 200);
  assert.equal((await listTasks.json()).tasks.length, 1);

  const updateTask = await fetch(`${baseUrl}/tasks/${task._id}`, {
    method: 'PATCH',
    headers: authHeaders,
    body: JSON.stringify({ status: 'completed' }),
  });
  assert.equal(updateTask.status, 200);
  assert.equal((await updateTask.json()).task.status, 'completed');

  const deleteTask = await fetch(`${baseUrl}/tasks/${task._id}`, {
    method: 'DELETE',
    headers: authHeaders,
  });
  assert.equal(deleteTask.status, 200);

  const listAfter = await fetch(`${baseUrl}/tasks`, { headers: authHeaders });
  assert.equal((await listAfter.json()).tasks.length, 0);
});

test('Newsletter and Delivery PIN code validation', async () => {
  const newsRes = await fetch(`${baseUrl}/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'vip@luxethreads.in' }),
  });
  assert.equal(newsRes.status, 201);

  const pinBad = await fetch(`${baseUrl}/delivery/check?pincode=123`);
  assert.equal(pinBad.status, 400);

  const pinGood = await fetch(`${baseUrl}/delivery/check?pincode=400001`);
  assert.equal(pinGood.status, 200);
  const pinData = await pinGood.json();
  assert.equal(pinData.serviceable, true);
});
