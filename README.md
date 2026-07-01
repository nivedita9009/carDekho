# CarFinder — AI-Powered Car Research Platform

Go from **"I don't know what car to buy"** to **"I'm confident about my shortlist."**

A full MERN stack application that scores every car in the dataset against a
buyer's stated priorities (budget, safety, mileage, purpose, reviews,
features) using a transparent weighted-ranking engine, then explains each
recommendation in plain English.

---

## Monorepo Structure

```
carfinder/
  backend/     Node.js + Express + MongoDB API
  frontend/    React + Vite + Tailwind SPA
```

## Features

- Landing page with hero + "Start Finding" flow
- Multi-step buyer preference form (budget slider, fuel, transmission,
  purpose, mileage/safety importance, seats, preferred brands)
- Weighted AI recommendation engine (Budget 25%, Safety 25%, Mileage 20%,
  Purpose 15%, Reviews 10%, Features 5%) returning the top 5 cars
- Per-car AI explanation: summary, pros, cons, best-for — powered by OpenAI
  with an automatic rule-based fallback when no API key is configured
- Side-by-side comparison of up to 3 cars with best-value highlighting and
  bar charts
- Car detail pages with specs, reviews, AI summary, and similar cars
- Persistent shortlist (bookmark cars) backed by MongoDB
- Recent searches with one-click reopen
- Smart filters (brand, price, fuel, transmission, safety, mileage) with
  live search
- Conversational AI chat grounded in the real dataset (no hallucinated cars)
- Radar chart score breakdown, glassmorphism UI, dark mode, loading
  skeletons, empty states, fully responsive

---

## Local Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env → set MONGO_URI (MongoDB Atlas), optionally OPENAI_API_KEY
npm run seed     # loads 90+ realistic cars into MongoDB
npm run dev      # http://localhost:5050
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# edit .env → VITE_API_BASE_URL=http://localhost:5050/api
npm run dev       # http://localhost:5173
```

Open http://localhost:5173 — the app is fully functional even without an
OpenAI key (explanations and chat fall back to a rule-based generator).

---

## Deployment Guide

### MongoDB Atlas

1. Create a free cluster at https://cloud.mongodb.com
2. Create a database user and allow network access (0.0.0.0/0 for simplicity,
   or Railway's static IPs for production)
3. Copy the connection string into `backend/.env` as `MONGO_URI`
4. Run `npm run seed` once, locally or via Railway's shell, to populate data

### Backend → Railway

1. Push the `backend/` folder to a GitHub repo (or the whole monorepo with
   Railway's root directory set to `backend`)
2. Create a new Railway project → Deploy from GitHub
3. Set environment variables in Railway's dashboard: `MONGO_URI`,
   `CLIENT_ORIGIN` (your Vercel URL), `OPENAI_API_KEY` (optional),
   `OPENAI_MODEL`, `NODE_ENV=production`
4. Railway auto-detects `npm start`. Note the generated public URL
   (e.g. `https://carfinder-api.up.railway.app`)

### Frontend → Vercel

1. Push `frontend/` to GitHub (or set Vercel's root directory to `frontend`)
2. Import the project in Vercel
3. Framework preset: Vite. Build command: `npm run build`. Output: `dist`
4. Set environment variable `VITE_API_BASE_URL` to your Railway backend URL
   plus `/api` (e.g. `https://carfinder-api.up.railway.app/api`)
5. Deploy — Vercel gives you a production URL

### Final Step

Update the backend's `CLIENT_ORIGIN` env var on Railway to your Vercel
domain so CORS allows the deployed frontend to call the API.

---

## Tech Stack

**Frontend:** React 18, Vite, TailwindCSS, React Router 6, TanStack React
Query, Axios, Recharts, Lucide Icons

**Backend:** Node.js, Express, Mongoose, express-validator, Helmet,
express-rate-limit

**AI:** OpenAI API (`gpt-4o-mini` by default) with a deterministic
rule-based fallback so the app never breaks without credits

**Database:** MongoDB Atlas

---

## Architecture Notes

- Recommendation scoring lives entirely in `backend/services/scoringService.js`
  — a pure, unit-testable function with no side effects, separate from the
  Express layer.
- AI calls are isolated in `backend/services/aiService.js` and always
  degrade gracefully if OpenAI is unavailable or the key is missing.
- The frontend has no login flow (out of scope for this assignment); a
  random anonymous ID is generated client-side and persisted in
  localStorage, sent via the `x-user-id` header, to scope shortlists and
  search history per browser.
- All API responses follow `{ success, data, message? }` for consistency.
