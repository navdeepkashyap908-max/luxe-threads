# ✨ LUXE THREADS — Editorial Luxury E-Commerce Platform

> *Wear Elegance. Live Luxury.*

## 🌐 Live Deployment Links
- **🛍️ Live Website (Vercel)**: https://luxe-threads-5cy79t0mo-nv-40a1.vercel.app
- **⚙️ Live Backend API (Render)**: https://luxe-threads-7dkj.onrender.com
- **💓 API Health Check**: https://luxe-threads-7dkj.onrender.com/api/health

## 🌟 Project Overview

**LUXE THREADS** is a modern, full-stack luxury fashion online store built with a clean, gallery-inspired design. It pairs classic serif headings (`Playfair Display`) with crisp modern body text (`Raleway`) on warm ivory and deep black surfaces, tailored for shoppers in India (`INR ₹`).

### 🛍️ What You Can Do
- **🏠 Browse the Storefront (`/`)**: Explore curated **Men's**, **Women's**, and **Kids'** collections, switch between *New Arrivals*, *Best Sellers*, *Trending*, and *Luxury* tabs, search products, read client stories, and join the Private Client List newsletter.
- **👗 View Product Details (`/product/:slug`)**: Inspect multiple product photos with zoom, pick colors and sizes, check the Atelier Size Guide, verify 6-digit Indian PIN code delivery & COD availability, and read patron reviews.
- **🔐 Account & Personalization**: Sign up or log in securely, sync your **Shopping Bag** and **Wishlist** to MongoDB, and manage personal **Styling & Tailoring Notes** (create, update, complete, and delete).

### 🧰 Tech Stack
- **🎨 Frontend**: React, Vite, Tailwind CSS, React Router
- **⚙️ Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT Auth, `bcryptjs`
- **☁️ Hosting**: Vercel (Frontend) + Render (Backend) + MongoDB Atlas (Database)

---

## 🛠️ How This Website Was Made

1. **🎨 UI Design (Google Stitch)**
   - Created the desktop and mobile designs for the Home storefront and Product Detail page with the LUXE THREADS color palette (`#FAF9F6`, `#F8F5EF`, `#111111`, `#C6A76B`) and typography.
2. **⚛️ React Frontend (`frontend/`)**
   - Turned the HTML/CSS designs into reusable React components and pages (`HomePage`, `ProductDetailPage`) with full mobile + desktop responsiveness and routing.
3. **🚀 Node.js & MongoDB Backend (`backend/`)**
   - Built a secure REST API using Express.js and MongoDB for user accounts, products, reviews, cart, wishlist, newsletter, PIN code delivery checks, and styling tasks.
4. **🔗 Connected & Tested**
   - Linked the React app to the backend APIs and tested routes, forms, authentication, and database persistence end-to-end.
5. **🐙 GitHub & Cloud Deployment**
   - Uploaded the clean codebase to GitHub (keeping secrets and `node_modules/` out) and configured it for **Render** + **Vercel**.

---

## 📁 Project Structure

```text
luxe-threads/
├── stitch-design/             # 🎨 Original Google Stitch UI exports & design system
├── frontend/                  # ⚛️ React + Vite + Tailwind CSS website
│   ├── src/
│   │   ├── api/               # 🌐 Backend API helper (VITE_API_URL)
│   │   ├── components/        # 🧩 Header, Footer, Cards, Product & Account Modal
│   │   ├── context/           # 🔄 Shared state (auth, bag, wishlist, products)
│   │   ├── data/              # 📦 Fallback catalog data
│   │   └── pages/             # 📄 HomePage & ProductDetailPage
│   ├── .env.example
│   └── package.json
├── backend/                   # ⚙️ Node.js + Express + MongoDB API
│   ├── src/
│   │   ├── config/            # 🗄️ MongoDB connection
│   │   ├── middleware/        # 🔒 JWT auth, validation & error handling
│   │   ├── models/            # 📋 User, Product, Task & Newsletter schemas
│   │   ├── routes/            # 🛣️ REST API endpoints
│   │   ├── seed/              # 🌱 Sample LUXE THREADS product seeder
│   │   ├── app.js             # ⚡ Express app & CORS setup
│   │   ├── server.js          # 🚀 Main server (uses MONGODB_URI)
│   │   └── serverMemory.js    # 🧪 Quick local server (in-memory MongoDB)
│   ├── test/                  # ✅ Automated API tests
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

---

## 💻 Run Locally on Your Computer

### 1. ⚙️ Start the Backend (`backend/`)

```bash
cd backend
npm install
cp .env.example .env
# Add your MONGODB_URI and JWT_SECRET inside .env
npm run dev
```

No local MongoDB installed? Run with an in-memory database for quick testing:
```bash
npm run dev:memory
```

Run automated API tests:
```bash
npm test
```

### 2. 🎨 Start the Frontend (`frontend/`)

```bash
cd frontend
npm install
cp .env.example .env
# Default: VITE_API_URL=http://localhost:5000/api
npm run dev
```

---

## ☁️ Deployment Guide: Render (Backend) + Vercel (Frontend)

Deploy the **backend first** so you can paste its live URL into Vercel.

### Step 1: 🚀 Deploy Backend on Render
1. Go to [https://render.com](https://render.com) → **New → Web Service** and connect this GitHub repo.
2. Enter these settings:
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
3. Add **Environment Variables**:
   - `MONGODB_URI` → Your MongoDB Atlas URI (`mongodb+srv://<user>:<password>@<cluster>.mongodb.net/luxe_threads?retryWrites=true&w=majority`)
   - `JWT_SECRET` → Click **Generate** in Render (or paste a strong random string)
   - `JWT_EXPIRES_IN` → `7d`
   - `CLIENT_ORIGIN` → Your Vercel site URL with **no trailing slash** (e.g. `https://luxe-threads.vercel.app`)
4. Once live, open `https://<your-backend>.onrender.com/api/health` to confirm it returns `{"status":"ok","service":"luxe-threads-backend"}`.

### Step 2: 🌐 Deploy Frontend on Vercel
1. Go to [https://vercel.com](https://vercel.com) → **Add New → Project** and import this GitHub repo.
2. Enter these settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add **Environment Variable** (for **Production**):
   - `VITE_API_URL` → `https://<your-backend>.onrender.com/api`
4. Click **Deploy** and copy your live website URL.

### Step 3: 🔗 Connect & Test
1. Make sure `CLIENT_ORIGIN` on Render matches your exact Vercel URL (`https://<your-frontend>.vercel.app`) and redeploy if changed.
2. Visit your live Vercel site and test browsing products, signing up, adding styling notes, subscribing to the newsletter, and checking PIN codes!

---

## 🔒 Security & Quick Troubleshooting
- **Keep secrets private**: Never upload `.env` files, database passwords, JWT secrets, or GitHub tokens.
- **`bad auth : authentication failed` on Render**: Double-check your **MongoDB Atlas → Database Access** username & password (not your Atlas website login), and avoid special characters in the password (or URL-encode them).
- **CORS error in browser**: Make sure `CLIENT_ORIGIN` on Render matches your Vercel URL exactly (`https://...`, no trailing `/`), then redeploy the backend.
- **Changes not showing**: Redeploy the service in Vercel or Render after updating environment variables.
