from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from schemas.schemas import UserProfile, SchemeResponse
from database import get_db
from models.models import Scheme
from services.eligibility_engine import get_eligible_schemes
from typing import List

router = APIRouter()

@router.post("/match", response_model=List[SchemeResponse])
def match_user_schemes(user: UserProfile, db: Session = Depends(get_db)):
    """
    Takes user profile and returns eligible schemes.
    """
    all_schemes = db.query(Scheme).all()
    
    if not all_schemes:
        raise HTTPException(status_code=404, detail="No schemes found in database. Please run the seeder.")

    eligible = get_eligible_schemes(user, all_schemes)
    
    # Map the SQLAlchemy objects to Pydantic responses
    response = []
    for s in eligible:
        response.append(SchemeResponse(
            id=s.id,
            name=s.name,
            description=s.description,
            benefits=s.benefits,
            required_documents=s.required_documents,
            application_link=s.application_link
        ))
    return response

@router.get("/", response_model=List[SchemeResponse])
def get_all_schemes(db: Session = Depends(get_db)):
    """
    Returns all seeded schemes for manual browsing.
    """
    schemes = db.query(Scheme).all()
    return schemes
