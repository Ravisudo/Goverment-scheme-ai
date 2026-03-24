from pydantic import BaseModel
from typing import List, Optional
from datetime import date, datetime

class UserProfile(BaseModel):
    age: Optional[int] = None
    gender: Optional[str] = None
    state: Optional[str] = None
    income: Optional[int] = None
    category: Optional[str] = None
    occupation: Optional[str] = None
    qualification: Optional[str] = None
    user_type: Optional[str] = None
    is_final_year: Optional[bool] = False

class SchemeResponse(BaseModel):
    id: str
    name: str
    description: str
    benefits: str
    required_documents: str
    application_link: Optional[str]

class JobResponse(BaseModel):
    id: str
    title: str
    department: str
    organization: str
    qualification_required: str
    min_qualification: str
    age_min: Optional[int] = None
    age_max: Optional[int] = None
    category: Optional[str] = None
    location: Optional[str] = None
    application_start_date: Optional[date] = None
    application_last_date: Optional[date] = None
    apply_link: str
    source_url: Optional[str] = None
    description: str
    last_updated: Optional[datetime] = None
    match_type: str = "eligible" # "eligible" or "conditional"
