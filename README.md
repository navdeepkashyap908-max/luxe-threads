# LUXE THREADS — Editorial Luxury E-Commerce Platform

> *Wear Elegance. Live Luxury.*

## Overview

**LUXE THREADS** is a full-stack luxury fashion e-commerce web application crafted with an editorial minimalist aesthetic—pairing high-contrast serif typography (`Playfair Display`) and crisp geometric sans-serif (`Raleway`) on warm ivory and deep black surfaces. Built for discerning shoppers in India (INR ₹), the platform spans curated Men's, Women's, and Kids' collections alongside an interactive Product Detail experience and authenticated client services.

### Key Features
- **Editorial Storefront (`/`)**: Hero campaign banner, department collections triptych (Men's Edit, Women's Couture, Kids' Atelier), tabbed product showcase (*New Arrivals*, *Best Sellers*, *Trending*, *Luxury*), live search with trending suggestions, Atelier story, client testimonials, lookbook, and newsletter subscription.
- **Product Detail Page (`/product/:slug`)**: Multi-angle image gallery with zoom toggle, color & size selectors with stock status, collapsible Atelier Size Guide, quantity stepper, Indian 6-digit PIN code delivery & COD checker, material/care accordions, client reviews, and *Frequently Styled Together* recommendations.
- **Client Account & Persistence**: JWT-based registration and sign-in (`bcryptjs` password hashing), persistent shopping bag and wishlist synced to MongoDB, and authenticated *Styling & Tailoring Notes* (full CRUD).

### Tech Stack
- **Frontend**: React, Vite, Tailwind CSS v3, React Router
- **Backend**: Node.js, Express.js, Mongoose (MongoDB), JWT, `bcryptjs`, `express-validator`
- **Deployment**: Vercel (Frontend) + Render (Backend) + MongoDB Atlas (Database)

---

## How This Website Was Built (Workflow)

1. **UI Design (Google Stitch)**
   - Designed the editorial luxury storefront (`Home`) and `Product Detail` views for both desktop and mobile using the LUXE THREADS design system (`Playfair Display`, `Raleway`, `Spline Sans Mono`, `#FAF9F6` off-white surface, `#F8F5EF` warm ivory, `#111111` deep black, and `#C6A76B` champagne gold).
2. **React Frontend Conversion (`frontend/`)**
   - Converted the Stitch HTML/CSS designs into modular React components and pages (`HomePage`, `ProductDetailPage`) using Vite, Tailwind CSS v3, and React Router (`react-router-dom`).
   - Verified responsiveness across desktop (`1440px`) and mobile (`390px`), interactive tabs, search, newsletter form, gallery zoom, size/color selectors, and PIN code validation.
3. **Node.js + Express + MongoDB Backend (`backend/`)**
   - Built a REST API with Express.js and Mongoose, `bcryptjs` password hashing, `jsonwebtoken` (JWT) authentication, `express-validator` request validation, and strict CORS configuration.
   - Implemented endpoints for user auth (`/api/auth/*`), products & reviews (`/api/products/*`), shopping bag (`/api/cart/*`), wishlist (`/api/wishlist/*`), styling/tailoring tasks CRUD (`/api/tasks/*`), newsletter (`/api/newsletter`), and PIN code serviceability (`/api/delivery/check`).
4. **Full-Stack Integration & Testing**
   - Connected the React frontend to the Express backend via `VITE_API_URL` and `StoreContext`, with automated backend integration tests (`node --test` + `mongodb-memory-server`) and end-to-end browser verification.
5. **Version Control & Deployment**
   - Pushed clean source code to GitHub (excluding `node_modules/`, `dist/`, and `.env`) for deployment on **Render** (backend) and **Vercel** (frontend).

---

## Project Structure

```text
luxe-threads/
├── frontend/                  # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── api/               # Fetch client (reads VITE_API_URL)
│   │   ├── components/        # Layout, home, product, and account modal components
│   │   ├── context/           # StoreContext (products, auth, bag, wishlist)
│   │   ├── data/              # Fallback catalog & lookbook data
│   │   └── pages/             # HomePage & ProductDetailPage
│   ├── .env.example
│   └── package.json
├── backend/                   # Node.js + Express + MongoDB REST API
│   ├── src/
│   │   ├── config/            # MongoDB connection
│   │   ├── middleware/        # JWT auth, validation, error handler
│   │   ├── models/            # User, Product, Task, NewsletterSubscriber
│   │   ├── routes/            # auth, products, cart, wishlist, tasks, storefront
│   │   ├── seed/              # Initial LUXE THREADS product catalog seeder
│   │   ├── app.js             # Express app & CORS setup
│   │   ├── server.js          # Production/local MongoDB entrypoint
│   │   └── serverMemory.js    # In-memory MongoDB dev entrypoint
│   ├── test/                  # Automated API integration tests
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

---

## Local Development Setup

### 1. Backend (`backend/`)

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MONGODB_URI and JWT_SECRET
npm run dev
```

For quick local testing without a running MongoDB server:
```bash
npm run dev:memory
```

Run backend API integration tests:
```bash
npm test
```

Seed the database manually (also runs automatically on startup if empty):
```bash
npm run seed
```

### 2. Frontend (`frontend/`)

```bash
cd frontend
npm install
cp .env.example .env
# Default: VITE_API_URL=http://localhost:5000/api
npm run dev
```

---

## Deployment Guide: Node.js on Render + React on Vercel

Deploy the **backend first** so you can use its public URL in the frontend configuration.

### Step 1: Deploy the Backend on Render
1. Open [https://render.com](https://render.com) → **New → Web Service** and connect this GitHub repository.
2. Configure the service settings:
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
3. Add **Environment Variables**:
   - `MONGODB_URI`: Your MongoDB Atlas connection string (`mongodb+srv://<user>:<password>@<cluster>.mongodb.net/luxe_threads?retryWrites=true&w=majority`). Ensure Atlas **Database Access** credentials are valid and **Network Access** allows `0.0.0.0/0`.
   - `JWT_SECRET`: Click **Generate** in Render (or use a strong 32+ character random string).
   - `JWT_EXPIRES_IN`: `7d`
   - `CLIENT_ORIGIN`: Your deployed Vercel frontend URL with **no trailing slash** (e.g. `https://luxe-threads.vercel.app`).
4. Deploy and verify `https://<your-backend>.onrender.com/api/health` returns `{"status":"ok","service":"luxe-threads-backend"}`.

### Step 2: Deploy the Frontend on Vercel
1. Open [https://vercel.com](https://vercel.com) → **Add New → Project** and import this GitHub repository.
2. Configure the project settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add **Environment Variables** (select **Production**):
   - `VITE_API_URL`: `https://<your-backend>.onrender.com/api`
4. Deploy and copy your live Vercel URL (`https://<your-frontend>.vercel.app`).

### Step 3: Connect & Verify
1. In Render → **Environment**, confirm `CLIENT_ORIGIN` matches your exact Vercel URL (`https://<your-frontend>.vercel.app`) and allow Render to redeploy if updated.
2. Open your Vercel site and test:
   - Product catalog loading from the backend
   - User registration & sign-in (Account modal)
   - Creating, updating, and deleting Styling & Tailoring Notes
   - Newsletter subscription and PIN code delivery check

---

## Security & Troubleshooting Notes
- **Never commit** `.env` files, database passwords, JWT secrets, or GitHub Personal Access Tokens.
- **`bad auth : authentication failed` on Render**: Verify your **MongoDB Atlas → Database Access** username/password (not your Atlas website login) and URL-encode any special characters in the password.
- **CORS errors in browser**: Ensure `CLIENT_ORIGIN` on Render matches your Vercel URL exactly (with `https://` and no trailing `/`), then redeploy the backend.
- **Environment variable changes not taking effect**: Trigger a manual redeploy on Vercel/Render after editing environment variables.
