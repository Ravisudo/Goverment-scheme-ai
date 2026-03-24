import sys
import os
import datetime
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from database import engine, SessionLocal, Base
from models.models import Job

# Drop and recreate all tables to apply any schema updates
print("Recreating database tables...")
Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)
print("Tables created successfully.")

db = SessionLocal()

today = datetime.date.today()
one_month_later = today + datetime.timedelta(days=30)
one_month_ago = today - datetime.timedelta(days=30)

jobs_data = [
    {
        "title": "Railway Group D Recruitment",
        "department": "Railway",
        "organization": "RRB",
        "qualification_required": "10th Pass",
        "min_qualification": "10th",
        "age_min": 18,
        "age_max": 33,
        "category": "job_seeker",
        "location": "All India",
        "application_start_date": today,
        "application_last_date": one_month_later,
        "apply_link": "https://indianrailways.gov.in",
        "description": "Recruitment for track maintainer, helper, and assistant pointsman.",
    },
    {
        "title": "SSC CHSL 2026",
        "department": "SSC",
        "organization": "Staff Selection Commission",
        "qualification_required": "12th Pass Minimum",
        "min_qualification": "12th",
        "age_min": 18,
        "age_max": 27,
        "category": "student",
        "location": "All India",
        "application_start_date": today,
        "application_last_date": one_month_later,
        "apply_link": "https://ssc.nic.in",
        "description": "Combined Higher Secondary Level Examination for LDC, JSA.",
    },
    {
        "title": "IBPS PO Banking Exam",
        "department": "Banking",
        "organization": "Institute of Banking Personnel Selection",
        "qualification_required": "Any Graduate",
        "min_qualification": "graduate",
        "age_min": 20,
        "age_max": 30,
        "category": "working_professional",
        "location": "All India",
        "application_start_date": today,
        "application_last_date": one_month_later,
        "apply_link": "https://ibps.in",
        "description": "Recruitment of Probationary Officers in participating banks.",
    },
    {
        "title": "UPSC Civil Services 2026",
        "department": "UPSC",
        "organization": "Union Public Service Commission",
        "qualification_required": "Graduate in any discipline",
        "min_qualification": "graduate",
        "age_min": 21,
        "age_max": 32,
        "category": "job_seeker",
        "location": "All India",
        "application_start_date": today,
        "application_last_date": one_month_later,
        "apply_link": "https://upsc.gov.in",
        "description": "Prestigious exam for IAS, IPS, IFS, and other central services.",
    },
    {
        "title": "State Police Constable",
        "department": "State Govt",
        "organization": "UP Police",
        "qualification_required": "12th Pass",
        "min_qualification": "12th",
        "age_min": 18,
        "age_max": 25,
        "category": "student",
        "location": "Uttar Pradesh",
        "application_start_date": today,
        "application_last_date": one_month_later,
        "apply_link": "https://uppbpb.gov.in",
        "description": "Massive recruitment drive for civil police constables.",
    },
    {
        "title": "Forest Guard (EXPIRED)",
        "department": "State Govt",
        "organization": "Forest Department",
        "qualification_required": "10th Pass",
        "min_qualification": "10th",
        "age_min": 18,
        "age_max": 40,
        "category": "job_seeker",
        "location": "Madhya Pradesh",
        "application_start_date": one_month_ago - datetime.timedelta(days=15),
        "application_last_date": one_month_ago, # Intentionally expired
        "apply_link": "https://mpforest.gov.in",
        "description": "Should not appear in search results because it is expired.",
    },
    {
        "title": "Postgraduate Teacher (PGT)",
        "department": "State Govt",
        "organization": "Education Board",
        "qualification_required": "Postgraduate Degree + B.Ed",
        "min_qualification": "postgraduate",
        "age_min": 21,
        "age_max": 40,
        "category": "job_seeker",
        "location": "Rajasthan",
        "application_start_date": today,
        "application_last_date": one_month_later,
        "apply_link": "https://education.rajasthan.gov.in",
        "description": "Recruitment for senior secondary teachers in state schools.",
    }
]

print("Seeding jobs into database...")
for data in jobs_data:
    job = Job(**data)
    db.add(job)

db.commit()
print("Jobs seeded successfully!")

db.close()
