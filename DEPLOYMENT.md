# JanSahayak AI - Deployment Guide

This project is built using a decoupled architecture. Follow these instructions to deploy to production.

## 1. Backend Deployment (Render / AWS)

### Option A: Render
1. Create a new Web Service on Render.
2. Connect your GitHub repository.
3. Set the Root Directory to `backend/`.
4. Build Command: `pip install -r requirements.txt`
5. Start Command: `uvicorn main:app --host 0.0.0.0 --port 10000`
6. In **Environment Variables**, add:
   - `OPENAI_API_KEY`
   - `DATABASE_URL` (You can create a Managed PostgreSQL DB right inside Render and paste the internal DB URL here).

### Option B: AWS (EC2)
1. Launch an Ubuntu EC2 Instance.
2. Install Python 3.10+, PostgreSQL, and Nginx.
3. Clone the repo and navigate to `backend/`.
4. Create a virtual environment and `pip install -r requirements.txt`.
5. Run the app using Gunicorn: `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app --bind 0.0.0.0:8000`.
6. Use Nginx to reverse proxy port 80 to 8000.

## 2. Frontend Deployment (Vercel)

Vercel is the easiest place to host the Vite React App.

1. Create an account on [Vercel](https://vercel.com).
2. Click **Add New Project** and import the repository.
3. Set the **Framework Preset** to `Vite`.
4. Set the **Root Directory** to `frontend/`.
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy**.

## 3. Database Initialization

Once your managed Database is running (on Render or AWS RDS), you must seed the initial schemes:
1. Connect to your backend instance terminal environment.
2. Run: `python scripts/seed_schemes.py`
3. This will create the schema tables using SQLAlchemy and insert the core curated government schemes.
