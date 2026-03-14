# Nexus — Your Campus, Connected

> Notes · Doubts · Campus Feed — One app for your entire college life

**Live stack:** MERN · Vercel · Render · MongoDB Atlas

---

## What's inside

| Feature | What it does |
|---|---|
| Notes | Upload & download study material, filter by branch/sem/subject, like & track downloads |
| Doubts | Ask questions, post answers, upvote, accept best answer, earn reputation |
| Campus Feed | Events, rides, food orders, lost & found, announcements with comments & likes |
| Reputation | Every contribution earns points — builds your campus identity |
| Profiles | Branch, semester, skills, bio — real student identity |

---

## Project structure

```
nexus/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/auth.js
│   ├── models/
│   ├── routes/
│   └── server.js
└── frontend/
    ├── src/
    │   ├── api/index.js
    │   ├── context/AuthContext.jsx
    │   ├── pages/
    │   └── App.jsx
    └── index.html
```

---

## Local setup

### 1. Backend

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env and add your MONGO_URI and JWT_SECRET

npm run dev
# Backend running on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install

# Create .env file
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api (default, no change needed for local)

npm run dev
# Frontend running on http://localhost:5173
```

---

## Deploy to production

### Step 1 — MongoDB Atlas

1. Go to https://cloud.mongodb.com
2. Create a free cluster (M0)
3. Add database user with username + password
4. Add IP 0.0.0.0/0 (allow all) in Network Access
5. Get connection string — looks like:
   `mongodb+srv://username:password@cluster.mongodb.net/nexus`

### Step 2 — Deploy backend to Render

1. Push your code to GitHub
2. Go to https://render.com → New → Web Service
3. Connect your GitHub repo
4. Settings:
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `node server.js`
5. Add environment variables:
   - `MONGO_URI` = your Atlas connection string
   - `JWT_SECRET` = any long random string (e.g. `nexus_jwt_2026_your_college_name`)
   - `PORT` = 5000
6. Deploy. Note your Render URL (e.g. `https://nexus-backend.onrender.com`)

### Step 3 — Deploy frontend to Vercel

1. Go to https://vercel.com → New Project
2. Import your GitHub repo
3. Settings:
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
4. Add environment variable:
   - `VITE_API_URL` = `https://your-render-url.onrender.com/api`
5. Deploy!

---

## Reputation system

| Action | Points |
|---|---|
| Upload notes | +5 |
| Post an answer | +3 |
| Answer gets accepted | +10 |

Levels:
- 🌱 Newcomer: 0–19
- 🌟 Helper: 20–49
- ⚡ Expert: 50–99
- 👑 Legend: 100+

---

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| Hosting (FE) | Vercel |
| Hosting (BE) | Render |
| DB hosting | MongoDB Atlas |

---

## Environment variables

**Backend (.env)**
```
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_here
PORT=5000
```

**Frontend (.env)**
```
VITE_API_URL=https://your-backend.onrender.com/api
```

---

Built for students. By a student.
