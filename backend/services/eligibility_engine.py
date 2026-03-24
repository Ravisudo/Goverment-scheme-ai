from typing import List, Tuple
import datetime
from models.models import Scheme, Job
from schemas.schemas import UserProfile

def check_eligibility(user: UserProfile, scheme: Scheme) -> bool:
    """
    Evaluates rule-based eligibility for schemes.
    Rules format example:
    {"income_max": 600000, "age_min": 18, "age_max": 60, "category": ["SC", "ST"], "state": ["all"]}
    """
    rules = scheme.eligibility_rules

    if not rules:
        return True # Scheme has no restrictions

    # Income Check
    if "income_max" in rules and user.income is not None:
        if user.income > rules["income_max"]:
            return False
            
    if "income_min" in rules and user.income is not None:
        if user.income < rules["income_min"]:
            return False

    # Age Check
    if "age_min" in rules and user.age is not None:
        if user.age < rules["age_min"]:
            return False
            
    if "age_max" in rules and user.age is not None:
        if user.age > rules["age_max"]:
            return False

    # Category Check
    if "category" in rules and user.category is not None:
        if user.category not in rules["category"]:
            return False

    # State Check
    if "state" in rules and user.state is not None:
        if rules["state"] != ["all"] and user.state not in rules["state"]:
             return False

    return True

def get_eligible_schemes(user: UserProfile, all_schemes: List[Scheme]) -> List[Scheme]:
    eligible = []
    for scheme in all_schemes:
        if check_eligibility(user, scheme):
            eligible.append(scheme)
    return eligible

def check_job_eligibility(user: UserProfile, job: Job) -> str:
    """
    Evaluates rule-based strict eligibility for Jobs.
    Returns: "eligible", "conditional", or "ineligible"
    """
    match_status = "eligible"
    qualification_order = {
        "10th": 1,
        "12th": 2,
        "graduate": 3,
        "postgraduate": 4
    }

    # 1. Qualification Check (Strict Hierarchy)
    if job.min_qualification:
        job_qual = job.min_qualification.lower()
        job_qual_val = qualification_order.get(job_qual, 99)
        # If user has no qualification, they don't meet requirements
        if not user.qualification:
             return "ineligible"
             
        user_qual = user.qualification.lower()
        user_qual_val = qualification_order.get(user_qual, 0)
        
        if user_qual_val < job_qual_val:
            # Final Year Exception
            if job_qual == "graduate" and user.is_final_year:
                match_status = "conditional"
            else:
                return "ineligible"

    # 2. Date Validation (Only active jobs)
    if job.application_last_date:
        today = datetime.date.today()
        if job.application_last_date < today:
            return "ineligible"

    # 3. Age Restrictions
    if user.age is not None:
        if job.age_min is not None and user.age < job.age_min:
            return "ineligible"
        if job.age_max is not None and user.age > job.age_max:
            return "ineligible"
            
    # 4. User Type / Category overlap (if needed)
    if job.category and user.user_type:
        if user.user_type.lower() != job.category.lower() and job.category.lower() != "all":
            pass

    return match_status

def get_eligible_jobs(user: UserProfile, all_jobs: List[Job]) -> List[Tuple[Job, str]]:
    eligible = []
    for job in all_jobs:
        status = check_job_eligibility(user, job)
        if status in ["eligible", "conditional"]:
            eligible.append((job, status))
    return eligible
