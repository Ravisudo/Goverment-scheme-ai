import requests
from bs4 import BeautifulSoup
import sys
import os
import re
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

# Add the parent directory to sys.path to import from sibling folders
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from database import engine, SessionLocal
from models.models import Scheme, Base

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def parse_eligibility(text: str) -> dict:
    """Guess eligibility and category from description text."""
    t_low = text.lower()
    rules = {"category": ["all"], "state": ["all"]}
    
    # User Type inference
    if any(k in t_low for k in ["student", "school", "education", "scholarship"]):
        rules["category"].append("student")
    if any(k in t_low for k in ["farmer", "agriculture", "crop", "kisan"]):
        rules["category"].append("farmer")
    if any(k in t_low for k in ["worker", "employment", "job", "mgnrega"]):
        rules["category"].append("working")
    if any(k in t_low for k in ["women", "girl", "maternity", "widow"]):
        rules["gender"] = "female"
        
    return rules

def scrape_schemes():
    print("Starting Govt Schemes Scraper: Wikipedia Verified List...")
    url = "https://en.wikipedia.org/wiki/List_of_schemes_of_the_government_of_India"
    headers = {"User-Agent": "Mozilla/5.0"}

    try:
        response = requests.get(url, headers=headers, timeout=12)
        response.raise_for_status()
    except Exception as e:
        print(f"Error fetching URL: {e}")
        return

    soup = BeautifulSoup(response.content, 'html.parser')
    
    # Wikipedia tables with class 'wikitable'
    tables = soup.find_all('table', class_='wikitable')
    if not tables:
        print("Error: Could not find any scheme tables.")
        return
        
    new_schemes_count = 0
    Base.metadata.create_all(bind=engine)
    db: Session = next(get_db())
    
    for table in tables:
        rows = table.find_all('tr')[1:] # Skip header
        for row in rows:
            cols = row.find_all(['td', 'th'])
            if len(cols) < 3:
                continue
                
            # Usually: Scheme Name, Ministry, Date, Description/Sector
            name = cols[0].text.strip()
            # Clean citations like [1]
            name = re.sub(r'\[\d+\]', '', name)
            
            if not name or len(name) < 5 or '\n' in name:
                continue
                
            department = cols[1].text.strip()
            department = re.sub(r'\[\d+\]', '', department)
            
            # The description/sector is usually the last or 2nd to last column
            desc = cols[-1].text.strip()
            desc = re.sub(r'\[\d+\]', '', desc)
            
            # Skip if already exists
            existing = db.query(Scheme).filter(Scheme.name == name).first()
            if existing:
                continue
                
            rules = parse_eligibility(desc)
            
            # Heuristics for required docs based on scheme type
            docs = "Aadhaar Card, Bank Account Details, Passport Size Photo"
            if "category" in rules and "farmer" in rules["category"]:
                docs += ", Kisan Credit Card / Land Records"
            if "student" in rules.get("category", []):
                docs += ", Marksheet, School ID, Income Certificate"
                
            new_scheme = Scheme(
                name=name,
                description=desc if len(desc) > 10 else f"{name} provided by {department}",
                department=department,
                benefits="Financial assistance / Subsidies / Support as applicable under the specific ministry guidelines.",
                required_documents=docs,
                eligibility_rules=rules
            )
            
            db.add(new_scheme)
            print(f"[+] Scraped Scheme: {name}")
            new_schemes_count += 1
            
            if new_schemes_count >= 50: # Scrape top 50
                break
        
        if new_schemes_count >= 50:
            break

    try:
        db.commit()
        print(f"\n✅ Successfully scraped and saved {new_schemes_count} new government schemes to Database!")
    except IntegrityError:
        db.rollback()
        print("\n❌ Database Integrity Error while saving schemes.")
    except Exception as e:
        db.rollback()
        print(f"\n❌ Error saving to DB: {e}")

if __name__ == "__main__":
    scrape_schemes()
