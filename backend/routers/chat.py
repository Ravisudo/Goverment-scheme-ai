from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from schemas.schemas import UserProfile
from database import get_db
from models.models import Scheme, Job
from services.ai_explainer import get_item_explanation
from services.eligibility_engine import check_job_eligibility

router = APIRouter()

@router.post("/explain")
def explain_item(
    item_id: str = Body(...),
    item_type: str = Body(default="scheme"), # "scheme" or "job"
    language: str = Body(default="Hinglish"),
    user: UserProfile = Body(...),
    db: Session = Depends(get_db)
):
    """
    Generates or fetches cached AI explanation of the scheme or job in the desired language.
    """
    if item_type == "job":
        item = db.query(Job).filter(Job.id == item_id).first()
        if not item:
            raise HTTPException(status_code=404, detail="Job not found")
        item_name = item.title
        match_status = check_job_eligibility(user, item)
        item_details = f"{item.description} | Match: {match_status}"
    else:
        item = db.query(Scheme).filter(Scheme.id == item_id).first()
        if not item:
            raise HTTPException(status_code=404, detail="Scheme not found")
        item_name = item.name
        item_details = item.benefits

    explanation = get_item_explanation(
        db=db, 
        item_id=item.id, 
        item_type=item_type,
        item_name=item_name,
        item_details=item_details,
        user=user, 
        language=language
    )
    
    return {"item_id": item.id, "item_type": item_type, "explanation": explanation}
