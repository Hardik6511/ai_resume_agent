from fastapi import APIRouter
from pydantic import BaseModel
import smtplib
from email.message import EmailMessage

router = APIRouter()

class ContactRequest(BaseModel):
    company: str
    role: str
    location: str
    salary: str
    message: str


@router.post("/contact")
def contact(data: ContactRequest):

    email = EmailMessage()

    email["Subject"] = "New Job Opportunity"

    email["From"] = "YOUR_GMAIL@gmail.com"

    email["To"] = "YOUR_GMAIL@gmail.com"

    email.set_content(
        f"""
Company: {data.company}

Role: {data.role}

Location: {data.location}

Salary: {data.salary}

Message:

{data.message}
"""
    )

    with smtplib.SMTP_SSL(
        "smtp.gmail.com",
        465
    ) as smtp:

        smtp.login(
            "YOUR_GMAIL@gmail.com",
            "YOUR_APP_PASSWORD"
        )

        smtp.send_message(email)

    return {
        "success": True
    }