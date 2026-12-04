# app/main.py

import os
import logging

from pathlib import Path
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from groq import AsyncGroq

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware

from app.models.schemas import (
    ChatRequest,
    ChatResponse
)

from app.services.resume_service import ResumeService
from app.services.agent_service import CandidateAgent

from app.core.candidate_config import candidate_preferences
from app.api.contact import router as contact_router


# =========================================
# 1. CONFIGURATION
# =========================================

BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / ".env")

logging.basicConfig(level=logging.INFO)

logger = logging.getLogger(__name__)

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

MODEL = os.getenv(
    "GROQ_MODEL",
    "openai/gpt-oss-120b"
)

RESUME_PATH = BASE_DIR / "data" / "my_resume.pdf"

if not GROQ_API_KEY:
    raise RuntimeError(
        "GROQ_API_KEY missing. Check your .env file."
    )


# =========================================
# 2. GROQ CLIENT
# =========================================

client = AsyncGroq(
    api_key=GROQ_API_KEY,
    timeout=30.0,
    max_retries=2
)


# =========================================
# 3. APPLICATION LIFESPAN
# =========================================

@asynccontextmanager
async def lifespan(app: FastAPI):

    logger.info("Starting AI Candidate Agent...")

    try:
        resume_service = ResumeService(
            client=client,
            model=MODEL
        )

        agent = CandidateAgent(
            client=client,
            model=MODEL
        )

        resume_text = resume_service.read_pdf(
            RESUME_PATH
        )

        resume = await resume_service.parse_resume(
            resume_text
        )

        app.state.resume = resume
        app.state.preferences = candidate_preferences
        app.state.agent = agent

        logger.info("Resume successfully loaded.")
        logger.info("Candidate: %s", resume.name)
        logger.info("AI Agent is ready.")

    except Exception:
        logger.exception(
            "Application initialization failed."
        )
        await client.close()
        raise

    yield

    await client.close()
    logger.info("AI Candidate Agent stopped.")


# =========================================
# 4. FASTAPI APPLICATION
# =========================================

app = FastAPI(
    title="AI Candidate Representation Agent",
    description="""
An intelligent AI agent that represents a candidate
during HR and technical recruitment conversations.
""",
    version="3.0.0",
    lifespan=lifespan
)


# =========================================
# 5. CORS CONFIGURATION
# =========================================

default_origins = ",".join([
    "https://ai-resume-agent-snowy.vercel.app",
    "http://localhost:3000",
    "http://localhost:5173",
])

origins = [
    origin.strip()
    for origin in os.getenv(
        "FRONTEND_ORIGINS",
        default_origins
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================
# 6. ROUTERS & HEALTH CHECK
# =========================================

app.include_router(
    contact_router,
    prefix="/api/v1"
)


@app.get("/")
async def home():
    return {
        "status": "online",
        "message": "AI Candidate Agent is running.",
        "version": app.version
    }


@app.get("/api/v1/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "candidate-agent"
    }


# =========================================
# 7. RESUME API
# =========================================

@app.get("/api/v1/resume")
async def get_resume(request: Request):

    resume = request.app.state.resume

    return {
        "name": resume.name,
        "total_experience_years": (
            resume.total_experience_years
        ),
        "skills": resume.skills,
        "experiences": resume.experiences,
        "education": resume.education,
        "projects": resume.projects,
        "certifications": resume.certifications
    }


# =========================================
# 8. AI CHAT API
# =========================================

@app.post(
    "/api/v1/chat",
    response_model=ChatResponse
)
async def chat(
    request: ChatRequest,
    http_request: Request
):

    resume = getattr(
        http_request.app.state,
        "resume",
        None
    )

    preferences = getattr(
        http_request.app.state,
        "preferences",
        None
    )

    agent = getattr(
        http_request.app.state,
        "agent",
        None
    )

    if not all([resume, preferences, agent]):
        raise HTTPException(
            status_code=503,
            detail="AI Agent is not initialized."
        )

    try:
        result = await agent.generate_response(
            question=request.question,
            resume=resume,
            preferences=preferences,
            mode=request.mode,
            history=request.history
        )

        return ChatResponse(
            answer=result.answer,
            intent=result.intent,
            mode=request.mode,
            candidate=resume.name
        )

    except Exception:
        logger.exception("Chat endpoint failed.")
        raise HTTPException(
            status_code=502,
            detail="AI response generation failed."
        )