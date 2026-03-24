# JanSahayak AI 🇮🇳

A highly accessible, mobile-first AI-powered assistant for Indian citizens to discover government schemes they are eligible for. Designed specifically for rural populations with low digital literacy.

## Features (Phase 1 MVP)
- **Minimalistic UI**: Extremely easy to use with large buttons and Hindi text.
- **Rule-Based Engine**: Safe, deterministic logic applying exact rules (`backend/services/eligibility_engine.py`).
- **AI Scheme Translator**: Uses OpenAI to explain complex government benefits in "Simple Hindi/Hinglish". Includes heavy local caching to keep API costs down.
- **Robust Database**: Normalized PostgreSQL structured DB for scalability.

## Local Setup

### 1. Database
Ensure you have PostgreSQL running locally on port 5432.
Create a database named `jansahayak`.

### 2. Backend
Navigate to the `backend/` directory.
1. Create a `.env` based on `.env.example` and put your `OPENAI_API_KEY`.
2. Install dependencies: `pip install -r requirements.txt`
3. Seed the database with manual schemes: `python scripts/seed_schemes.py`
4. Run the server: `uvicorn main:app --reload`
*(Server will start on http://localhost:8000)*

### 3. Frontend
Navigate to the `frontend/` directory.
1. Install dependencies: `npm install`
2. Start the Vite server: `npm run dev`
*(App will run on http://localhost:5173)*

## Tech Stack
- Frontend: React, Vite, Tailwind CSS (Mobile-First)
- Backend: Python FastAPI, SQLAlchemy, PostgreSQL
- AI: OpenAI API (Cost-control caching implemented)
