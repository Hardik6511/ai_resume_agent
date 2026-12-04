from pydantic import BaseModel, Field
from typing import Literal


class Experience(BaseModel):
    company: str | None = None
    role: str | None = None
    duration: str | None = None
    description: str | None = None
    skills_used: list[str] = Field(default_factory=list)


class Resume(BaseModel):
    name: str | None = None
    email: str | None = None
    phone: str | None = None

    total_experience_years: float | None = None

    skills: list[str] = Field(default_factory=list)
    experiences: list[Experience] = Field(default_factory=list)
    education: list[str] = Field(default_factory=list)
    projects: list[str] = Field(default_factory=list)
    certifications: list[str] = Field(default_factory=list)


class CandidatePreferences(BaseModel):

    open_to_work: bool | None = None

    preferred_roles: list[str] = Field(
        default_factory=lambda: [
            "Software Development Engineer",
            "Full Stack Developer"
        ]
    )

    employment_type: list[str] = Field(
        default_factory=lambda: [
            "Full-time",
            "Internship"
        ]
    )

    preferred_work_mode: list[str] = Field(
        default_factory=lambda: [
            "Remote",
            "Hybrid",
            "On-site"
        ]
    )

    preferred_location: list[str] = Field(
        default_factory=list
    )

    willing_to_relocate: bool | None = None

    expected_salary: str | None = None

    notice_period: str | None = None

    career_goals: str | None = None


IntentType = Literal[
    "job_availability",
    "self_introduction",
    "technical_skills",
    "work_experience",
    "projects",
    "education",
    "certifications",
    "job_role",
    "salary_expectation",
    "relocation",
    "notice_period",
    "strengths",
    "weaknesses",
    "why_hire",
    "technical_concept",
    "job_description",
    "general_hr",
    "unknown"
]


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]

    content: str = Field(
        min_length=1,
        max_length=4000
    )


class ChatRequest(BaseModel):

    question: str = Field(
        min_length=2,
        max_length=2000
    )

    mode: Literal[
        "auto",
        "hr",
        "technical",
        "recruiter",
        "introduction"
    ] = "auto"

    history: list[ChatMessage] = Field(
        default_factory=list,
        max_length=12
    )


class AgentResult(BaseModel):
    intent: IntentType
    answer: str


class ChatResponse(BaseModel):
    answer: str
    intent: IntentType
    mode: str
    candidate: str | None = None