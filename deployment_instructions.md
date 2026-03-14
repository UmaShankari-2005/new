# AI Preventive Health Tracker Deployment Guide

Your project's folder structure is now correctly split into `frontend` and `backend` repositories, completely modularized and optimized for cloud deployments.

```
health cqre/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── Procfile
│   └── models/
│       ├── disease_models.pkl
│       └── scaler.pkl
└── frontend/
    ├── src/
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

## Step 1: Push to GitHub
Both services need to be pushed to GitHub to take advantage of continuous integration.
Create a new GitHub repository, and push your entire codebase (or split them into two repos, one for frontend, one for backend, based on your preference).

## Step 2: Deploying the Backend (Render)
Render makes deploying Flask + Gunicorn simple.

1. Go to **[Render.com](https://render.com/)**, sign up/login, and click **New > Web Service**.
2. Connect your GitHub repository.
3. If you have a monorepo (one repo for both frontend and backend), set the **Root Directory** to `backend`.
4. Configure the settings:
   - **Environment:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
5. Click **Create Web Service**. 
6. Render will assign you a URL (e.g., `https://health-tracker-api.onrender.com`). *Ensure you update `frontend/src/api/api.js` if it differs from this URL prior to deploying the frontend!*

## Step 3: Deploying the Frontend (Vercel)
Vercel is optimized for Vite + React applications.

1. Go to **[Vercel.com](https://vercel.com/)**, sign up/login, and click **Add New > Project**.
2. Import the same GitHub repository.
3. If you have a monorepo, set the **Root Directory** to `frontend`.
4. Configure the settings (Vercel generally auto-detects these, but just in case):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Vercel will install dependencies, build the React app, and assign you a URL (e.g., `https://health-tracker.vercel.app`).

## Congratulations!
Your frontend and backend will now be live on the public internet, completely synced and talking to each other using CORS and stateless API design.
