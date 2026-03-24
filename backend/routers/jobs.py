from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from schemas.schemas import UserProfile, JobResponse
from database import get_db
from models.models import Job
from services.eligibility_engine import get_eligible_jobs
from typing import List

router = APIRouter()

@router.post("/match", response_model=List[JobResponse])
def match_user_jobs(user: UserProfile, db: Session = Depends(get_db)):
    """
    Takes user profile and returns strictly eligible jobs based on qualification.
    """
    all_jobs = db.query(Job).all()
    
    if not all_jobs:
        raise HTTPException(status_code=404, detail="No jobs found in database. Please run the seeder.")

    eligible = get_eligible_jobs(user, all_jobs)
    
    # Map the SQLAlchemy objects to Pydantic responses
    response = []
    for j, status in eligible:
        response.append(JobResponse(
            id=j.id,
            title=j.title,
            department=j.department,
            organization=j.organization,
            qualification_required=j.qualification_required,
            min_qualification=j.min_qualification,
            age_min=j.age_min,
            age_max=j.age_max,
            category=j.category,
            location=j.location,
            application_start_date=j.application_start_date,
            application_last_date=j.application_last_date,
            apply_link=j.apply_link,
            source_url=j.source_url,
            description=j.description,
            last_updated=j.last_updated,
            match_type=status # NEW FIELD
        ))
    return response

@router.get("/", response_model=List[JobResponse])
def get_all_jobs(db: Session = Depends(get_db)):
    """
    Returns all seeded jobs for manual browsing.
    """
    jobs = db.query(Job).all()
    return jobs
