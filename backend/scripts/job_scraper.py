import requests
from bs4 import BeautifulSoup
import datetime
import sys
import os
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

# Add the parent directory to sys.path to import from sibling folders
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from database import engine, SessionLocal
from models.models import Job, Base

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def parse_qualification(title: str) -> tuple:
    """Guess minimal qualification from job title based on standard terms."""
    title_lower = title.lower()
    
    # Defaults
    min_qual = "10th"
    qual_req = "10th Pass"
    
    if "degree" in title_lower or "graduate" in title_lower or "po" in title_lower or "clerk" in title_lower or "officer" in title_lower or "upsc" in title_lower or "cgl" in title_lower:
        min_qual = "graduate"
        qual_req = "Bachelor's Degree in any discipline"
    elif "12th" in title_lower or "intermediate" in title_lower or "chsl" in title_lower or "stenographer" in title_lower or "constable" in title_lower:
        min_qual = "12th"
        qual_req = "12th Pass from a recognized board"
    elif "10th" in title_lower or "matric" in title_lower or "mts" in title_lower or "group d" in title_lower:
        min_qual = "10th"
        qual_req = "10th Pass"
    elif "medical" in title_lower or "doctor" in title_lower or "engineer" in title_lower or "manager" in title_lower or "pg" in title_lower or "professor" in title_lower:
        min_qual = "postgraduate"
        qual_req = "Relevant Degree/PG"
        
    return min_qual, qual_req

def scrape_jobs():
    print("Starting Govt Jobs Scraper: SarkariResult...")
    url = "https://www.sarkariresult.com/latestjob/"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36"
    }

    try:
        response = requests.get(url, headers=headers, timeout=12)
        response.raise_for_status()
    except Exception as e:
        print(f"Error fetching URL: {e}")
        return

    soup = BeautifulSoup(response.content, 'html.parser')
    
    # Typically SarkariResult stores latest jobs inside a div with id "post"
    post_div = soup.find('div', id='post')
    if not post_div:
        print("Error: Could not find the '#post' div. The page structure might have changed.")
        return
        
    job_links = post_div.find_all('a')
    new_jobs_count = 0
    
    # Ensure tables exist (will skip safely if they do)
    Base.metadata.create_all(bind=engine)
    db: Session = next(get_db())
    
    today = datetime.date.today()
    default_deadline = today + datetime.timedelta(days=30)
    
    for link in job_links:
        title = link.text.strip()
        href = link.get('href', '')
        
        # Avoid non-job links and headers
        if not title or len(title) < 8 or href == '#' or 'admit card' in title.lower() or 'result' in title.lower():
            continue
            
        if not href.startswith('http'):
            href = "https://www.sarkariresult.com/" + href.lstrip('/')
            
        # Heuristics parsing
        min_q, q_req = parse_qualification(title)
        
        dept = "Govt of India"
        org = "Various Departments"
        t_low = title.lower()
        if "up " in t_low or "uppsc" in t_low or "upsssc" in t_low or "allahabad" in t_low:
            dept = "UP State Govt"
            org = "UPPSC/UPSSSC"
        elif "ssc" in t_low:
            dept = "Staff Selection Commission"
            org = "SSC"
        elif "railway" in t_low or "rrb" in t_low:
            dept = "Indian Railways"
            org = "RRB"
        elif "bank" in t_low or "ibps" in t_low or "sbi" in t_low or "rbi" in t_low:
            dept = "Banking Sector"
            org = "IBPS/SBI/RBI"
        elif "upsc" in t_low or "ias" in t_low or "nda" in t_low or "cds" in t_low:
            dept = "UPSC Central Services"
            org = "UPSC"
        elif "army" in t_low or "navy" in t_low or "air force" in t_low or "defence" in t_low:
            dept = "Defence Forces"
            org = "Indian Armed Forces"
        elif "bihar" in t_low or "bpsc" in t_low:
            dept = "Bihar State Govt"
            org = "BPSC"
        elif "mp " in t_low or "mppsc" in t_low:
            dept = "MP State Govt"
            org = "MPPSC"
            
        age_min = 18
        age_max = 28 if min_q in ["10th", "12th"] else 35
            
        # Check if already in DB
        existing = db.query(Job).filter(Job.title == title).first()
        if existing:
            continue
            
        new_job = Job(
            title=title,
            department=dept,
            organization=org,
            description=f"Automated listing from SarkariResult: '{title}'. Please click the 'Apply Link' to see the official detailed notification.",
            qualification_required=q_req,
            min_qualification=min_q,
            age_min=age_min,
            age_max=age_max,
            category="all",
            location="All India" if ("up" not in t_low and "bihar" not in t_low and "mp " not in t_low) else "State Level",
            application_start_date=today,
            application_last_date=default_deadline,  # Since we don't open the second page to verify
            apply_link=href,
            source_url=href
        )
        
        db.add(new_job)
        print(f"[+] Found & Added New Job: {title}")
        new_jobs_count += 1
        
        # Scrape 25 at a time max
        if new_jobs_count >= 25:
            break

    try:
        db.commit()
        print(f"\n✅ Successfully scraped and saved {new_jobs_count} new live jobs to Database!")
    except IntegrityError:
        db.rollback()
        print("\n❌ Database Integrity Error while saving jobs.")
    except Exception as e:
        db.rollback()
        print(f"\n❌ Error saving to DB: {e}")

if __name__ == "__main__":
    scrape_jobs()
