# JanSahayak AI 🇮🇳

<div align="center">

[![Live App](https://img.shields.io/badge/Live%20Demo-yogya--delta.vercel.app-16A34A?style=for-the-badge&logo=vercel&logoColor=white)](https://yogya-delta.vercel.app)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-Vite%20%7C%20Tailwind-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![OpenAI](https://img.shields.io/badge/AI%20Explainer-Hindi%20%2F%20Hinglish-412991?style=for-the-badge)

**Bilingual citizen-assistance platform combining deterministic rule-based eligibility matching with cost-controlled Hindi & Hinglish AI explanations for Indian Government Schemes and Jobs.**

[Live Deployment](https://yogya-delta.vercel.app) • [Architecture](#-system-architecture) • [API Endpoints](#-backend-api) • [Local Setup](#-local-setup)

</div>

---

## 🎯 Problem & Design Philosophy

Indian citizens — particularly rural applicants and first-time job seekers — struggle to navigate scattered portals and complex English eligibility notices across central/state welfare schemes and public-sector job openings.

**JanSahayak AI** separates strict eligibility from language generation:
1. **Deterministic Rules First (`eligibility_engine.py`)**: Income caps, age bounds, social categories (`SC`, `ST`, `OBC`, etc.), state filters, and educational qualification hierarchies (`10th < 12th < graduate < postgraduate`, including final-year conditional matching) are evaluated deterministically in Python—never delegated to an LLM.
2. **Cached Bilingual Explanation Layer (`ai_explainer.py`)**: Once a scheme or job matches, an MD5 profile hash checks `AICache` before optionally invoking OpenAI (`gpt-3.5-turbo`) to explain *why* the user may qualify and list clear next steps in simple **Hindi** or **Hinglish**, always appending an official verification disclaimer.
3. **Graceful Offline Fallback**: When `OPENAI_API_KEY` is unset, the backend automatically serves structured bilingual template explanations for zero-cost local development.

---

## 🏗️ System Architecture

```text
React + Vite + Tailwind UI (https://yogya-delta.vercel.app)
   ├── /                  Landing page & Hindi/Eng toggle
   ├── /schemes           Government scheme eligibility matcher & browser
   ├── /jobs              Qualification-based government job matcher
   ├── /state/:stateName  State-filtered scheme & recruitment explorer
   └── /about, /contact   Platform guidance & citizen disclaimers
            │
            ▼ HTTPS / REST (FastAPI + SQLAlchemy)
   ├── POST /api/schemes/match & GET /api/schemes/
   ├── POST /api/jobs/match    & GET /api/jobs/
   ├── POST /api/chat/explain  ──▶ AICache (MD5 profile hash) ──▶ OpenAI API / Fallback
   └── SQLite (sqlite:///./jansahayak.db default) or PostgreSQL via DATABASE_URL
```

---

## ✨ Key Features

- **Dual Discovery Engines**: Supports both welfare/scholarship **Schemes** (`/api/schemes`) and government **Jobs** (`/api/jobs` with `eligible` vs. `conditional` final-year flags).
- **Accessible Citizen UI**: Large mobile-first touch targets, state-wise filtering, document checklists, and instant **Hindi / English** language switching.
- **Cost & Hallucination Safeguards**: MD5 trait caching avoids duplicate OpenAI API calls; prompts explicitly forbid guaranteeing eligibility and append an official government portal verification notice.
- **Cloud Deployment Ready**: Pre-configured for **Vercel** (`frontend/`) and **Render / Gunicorn** (`backend/render.yaml`, `DEPLOYMENT.md`).

---

## 📁 Repository Structure

```text
Goverment-scheme-ai/
├── backend/
│   ├── main.py                       # FastAPI entrypoint & CORS configuration
│   ├── database.py                   # SQLAlchemy engine (SQLite default / PostgreSQL env)
│   ├── models/models.py              # Scheme, Job & AICache ORM models
│   ├── schemas/schemas.py            # Pydantic request/response contracts
│   ├── routers/                      # /api/schemes, /api/jobs, /api/chat routes
│   ├── services/
│   │   ├── eligibility_engine.py     # Rule-based matching + qualification hierarchy
│   │   └── ai_explainer.py           # Cached bilingual OpenAI explanation service
│   ├── scripts/                      # Scheme & job seeders / scrapers
│   ├── render.yaml
│   └── requirements.txt
├── frontend/
│   ├── src/pages/                    # SchemePage, JobPage, StatePage, AboutPage, ContactPage
│   ├── src/components/               # SimpleForm, ChatFlow, SchemeCard, JobCard, LandingPage
│   └── package.json
├── DEPLOYMENT.md
├── .env.example
└── README.md
```

---

## 🚀 Local Setup

### 1. Backend (FastAPI — runs with SQLite out of the box)

```bash
git clone https://github.com/Ravisudo/Goverment-scheme-ai.git
cd Goverment-scheme-ai/backend

python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt

# Optional: configure OPENAI_API_KEY & PostgreSQL DATABASE_URL in ../.env
# (Runs with SQLite jansahayak.db + built-in explanation fallback if omitted)
python scripts/seed_schemes.py
uvicorn main:app --reload
```
API & Swagger UI: `http://localhost:8000/docs`

### 2. Frontend (React + Vite)

```bash
cd ../frontend
npm install
npm run dev
```
Web App: `http://localhost:5173`

For production hosting on Render/AWS and Vercel, see [`DEPLOYMENT.md`](./DEPLOYMENT.md).

---

## 👤 Author & Connect

**Ravi Kumar** — AI / ML Engineer & Data Analyst  
- **Live Demo:** [yogya-delta.vercel.app](https://yogya-delta.vercel.app)
- **GitHub:** [@Ravisudo](https://github.com/Ravisudo)
- **LinkedIn:** [linkedin.com/in/ravi-kumar-1217b8321](https://www.linkedin.com/in/ravi-kumar-1217b8321/)
- **Email:** raviyadav96440@gmail.com
