from app.models.schemas import CandidatePreferences


candidate_preferences = CandidatePreferences(

    open_to_work=True,

    preferred_roles=[
        "Software Development Engineer",
        "Full Stack Developer",
        "Backend Developer"
    ],

    employment_type=[
        "Full-time",
        "Internship"
    ],

    preferred_work_mode=[
        "Remote",
        "Hybrid",
        "On-site"
    ],

    preferred_location=[
        "India",
        "Bangalore",
        "Hyderabad",
        "Pune",
        "Noida"
    ],

    willing_to_relocate=True,

    expected_salary=None,

    notice_period=None,

    career_goals=(
        "I want to build scalable software applications, "
        "improve my problem-solving skills and work as "
        "a Software Development Engineer."
    )

)