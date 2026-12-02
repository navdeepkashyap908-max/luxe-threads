# LUXE THREADS — Editorial Luxury E-Commerce Platform

Full-stack e-commerce web application built from Google Stitch designs, featuring a React + Vite + Tailwind CSS frontend and a Node.js + Express + MongoDB backend.

## Project Structure

- `frontend/` — React 19 + Vite + Tailwind CSS v3 + React Router storefront and product detail pages
- `backend/` — Express.js + Mongoose REST API with JWT authentication, `bcryptjs` password hashing, `express-validator`, cart/wishlist, product reviews, newsletter, PIN code delivery check, and tasks CRUD

## Setup & Running Locally

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# Update MONGODB_URI and JWT_SECRET in .env
npm run dev
```

For quick local testing without a running MongoDB instance:
```bash
npm run dev:memory
```

Run backend API integration tests:
```bash
npm test
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
