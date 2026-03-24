from sqlalchemy import Column, Integer, String, Text, JSON, Date, DateTime
import uuid
import sys
import os
import datetime
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    age = Column(Integer, nullable=True)
    gender = Column(String, nullable=True)
    state = Column(String, nullable=True)
    income_range = Column(String, nullable=True)
    category = Column(String, nullable=True)
    qualification = Column(String, nullable=True)
    user_type = Column(String, nullable=True)

class Scheme(Base):
    __tablename__ = "schemes"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, index=True)
    description = Column(Text)
    benefits = Column(Text)
    required_documents = Column(Text)
    application_link = Column(String, nullable=True)
    department = Column(String, nullable=True, index=True)
    state = Column(String, nullable=True, index=True)
    
    # Strict JSON field (Compatible with SQLite)
    eligibility_rules = Column(JSON, nullable=False)

class Job(Base):
    __tablename__ = "jobs"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, index=True)
    department = Column(String, index=True)
    organization = Column(String, nullable=True)
    qualification_required = Column(String)  # display string e.g. "12th pass minimum"
    min_qualification = Column(String, index=True) # standardized: "10th", "12th", "graduate", "postgraduate"
    age_min = Column(Integer, nullable=True)
    age_max = Column(Integer, nullable=True)
    category = Column(String, nullable=True) # "student", "job_seeker", "experienced", etc
    location = Column(String, nullable=True)
    application_start_date = Column(Date, nullable=True)
    application_last_date = Column(Date, nullable=True)
    apply_link = Column(String, nullable=True)
    source_url = Column(String, nullable=True)
    description = Column(Text)
    last_updated = Column(DateTime, default=datetime.datetime.utcnow)

class AICache(Base):
    __tablename__ = "ai_cache"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    item_id = Column(String, index=True) # Renamed scheme_id to item_id (can be job or scheme)
    item_type = Column(String, index=True, default="scheme")
    user_profile_hash = Column(String, index=True)
    explanation_hindi = Column(Text)
    explanation_hinglish = Column(Text)
