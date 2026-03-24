from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import schemes, chat, jobs

app = FastAPI(
    title="JanSahayak AI",
    description="Government Schemes & Jobs Assistant MVP Backend",
    version="1.1.0"
)

# Allow React app running on port 5173 to access this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, set this to your exact Vercel frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(schemes.router, prefix="/api/schemes", tags=["Schemes"])
app.include_router(jobs.router, prefix="/api/jobs", tags=["Jobs"])
app.include_router(chat.router, prefix="/api/chat", tags=["Chat & AI"])

@app.get("/")
def health_check():
    return {"status": "ok", "message": "JanSahayak AI Backend is running"}
