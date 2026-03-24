import json
from sqlalchemy.orm import Session
from models.models import Scheme
from database import SessionLocal, engine, Base

Base.metadata.create_all(bind=engine)

schemes_data = [
    # Existing 5 Schemes
    {
        "name": "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
        "description": "Financial benefit of Rs. 6000 per year to all landholding farmers' families.",
        "benefits": "Rs 6000 in three equal installments every 4 months.",
        "required_documents": "Aadhaar Card, Citizenship Proof, Landholding Papers, Bank Account Details",
        "application_link": "https://pmkisan.gov.in/",
        "eligibility_rules": {"occupation": ["Farmer"], "state": ["all"]}
    },
    {
        "name": "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB-PMJAY)",
        "description": "Health cover of Rs. 5 lakhs per family per year for secondary and tertiary care hospitalization.",
        "benefits": "Rs 5 Lakhs health insurance cover per family per year.",
        "required_documents": "Ration Card, Voter ID, Aadhaar Card",
        "application_link": "https://pmjay.gov.in/",
        "eligibility_rules": {"income_max": 250000, "category": ["SC", "ST"], "state": ["all"]}
    },
    {
        "name": "Pradhan Mantri Awas Yojana (PMAY) - Gramin",
        "description": "Housing for All. Providing pucca house with basic amenities to all houseless households.",
        "benefits": "Financial assistance of Rs. 1.20 lakh in plain areas.",
        "required_documents": "Aadhaar, Job Card, Bank Passbook, Swachh Bharat Mission number",
        "application_link": "https://pmayg.nic.in/",
        "eligibility_rules": {"income_max": 150000, "state": ["all"]}
    },
    {
        "name": "Post Matric Scholarship Scheme for SC Students",
        "description": "Financial assistance to SC students for studying at post matriculation/post secondary stage.",
        "benefits": "Maintenance allowance, reimbursement of compulsory non-refundable fees.",
        "required_documents": "Caste Certificate, Income Certificate, Marksheet, Aadhaar",
        "application_link": "https://scholarships.gov.in/",
        "eligibility_rules": {"occupation": ["Student"], "category": ["SC"], "income_max": 250000, "state": ["all"]}
    },
    {
        "name": "Senior Citizen Savings Scheme (SCSS)",
        "description": "A government-sponsored savings scheme for senior citizens offering higher interest rates.",
        "benefits": "Interest rate of 8.2% per annum, tax benefits under section 80C.",
        "required_documents": "Proof of Age (PAN, Passport), Aadhaar, Address Proof",
        "application_link": "https://www.indiapost.gov.in/",
        "eligibility_rules": {"age_min": 60, "state": ["all"]}
    },

    # New 15 Schemes
    {
        "name": "Atal Pension Yojana (APY)",
        "description": "Guaranteed minimum pension scheme for the unorganized sector workers.",
        "benefits": "Pension of Rs 1000 to Rs 5000 per month after 60 years of age.",
        "required_documents": "Aadhaar Card, Bank Account",
        "application_link": "https://npscra.nsdl.co.in/scheme-details.php",
        "eligibility_rules": {"age_min": 18, "age_max": 40, "occupation": ["Farmer", "Unemployed"], "state": ["all"]}
    },
    {
        "name": "Stand Up India Scheme",
        "description": "Bank loans between 10 lakh and 1 Crore to at least one SC or ST borrower and one woman borrower per bank branch.",
        "benefits": "Credit facility for setting up a greenfield enterprise.",
        "required_documents": "Identity Proof, Business Plan, Caste Certificate (if applicable)",
        "application_link": "https://www.standupmitra.in/",
        "eligibility_rules": {"age_min": 18, "category": ["SC", "ST"], "occupation": ["Business"], "state": ["all"]}
    },
    {
        "name": "Beti Bachao Beti Padhao",
        "description": "To prevent gender biased sex selective elimination and ensure survival and protection of the girl child.",
        "benefits": "Education and welfare funding for the girl child.",
        "required_documents": "Birth Certificate, Aadhaar Card, Parents' ID",
        "application_link": "https://wcd.nic.in/bbbp-schemes",
        "eligibility_rules": {"age_max": 10, "state": ["all"]}
    },
    {
        "name": "Sukanya Samriddhi Yojana (SSY)",
        "description": "A small deposit scheme for the girl child launched as a part of the 'Beti Bachao Beti Padhao' campaign.",
        "benefits": "High interest rate (around 8.0%) and tax benefits under section 80C.",
        "required_documents": "Girl's Birth Certificate, Parent's ID and Address Proof",
        "application_link": "https://www.indiapost.gov.in/",
        "eligibility_rules": {"age_max": 10, "state": ["all"]}
    },
    {
        "name": "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
        "description": "National Mission for Financial Inclusion to ensure access to financial services in an affordable manner.",
        "benefits": "Zero balance account, RuPay Debit card, accidental insurance cover of Rs. 2 lakh.",
        "required_documents": "Aadhaar Card, Passport size photos",
        "application_link": "https://pmjdy.gov.in/",
        "eligibility_rules": {"age_min": 10, "state": ["all"]}
    },
    {
        "name": "Pradhan Mantri Mudra Yojana (PMMY)",
        "description": "Loans up to Rs. 10 Lakhs to non-corporate, non-farm small/micro enterprises.",
        "benefits": "Collateral-free loans for expanding small businesses.",
        "required_documents": "Identity Proof, Residence Proof, Business Proof",
        "application_link": "https://www.mudra.org.in/",
        "eligibility_rules": {"occupation": ["Business", "Unemployed"], "state": ["all"]}
    },
    {
        "name": "Deen Dayal Upadhyaya Grameen Kaushalya Yojana (DDU-GKY)",
        "description": "Skill training programmes for rural youth.",
        "benefits": "Free skill training, placement assistance, post-placement support.",
        "required_documents": "Aadhaar Card, BPL Card, Education Certificates",
        "application_link": "http://ddugky.gov.in/",
        "eligibility_rules": {"age_min": 15, "age_max": 35, "income_max": 150000, "state": ["all"]}
    },
    {
        "name": "Rashtriya Vayoshri Yojana",
        "description": "Providing Physical Aids and Assisted-living Devices for Senior citizens belonging to BPL category.",
        "benefits": "Free walking sticks, hearing aids, wheelchairs, etc.",
        "required_documents": "BPL Card, Aadhaar, Age Proof, Medical Certificate",
        "application_link": "https://socialjustice.gov.in/",
        "eligibility_rules": {"age_min": 60, "income_max": 100000, "state": ["all"]}
    },
    {
        "name": "PM Ujjwala Yojana",
        "description": "Providing clean cooking fuel to poor households.",
        "benefits": "Free LPG connection along with financial assistance.",
        "required_documents": "BPL Ration Card, Aadhaar, Bank Copy",
        "application_link": "https://www.pmuy.gov.in/",
        "eligibility_rules": {"income_max": 100000, "state": ["all"]}
    },
    {
        "name": "National Family Benefit Scheme (NFBS)",
        "description": "A lump sum financial aid to BPL households on the death of the primary breadwinner.",
        "benefits": "One-time grant of Rs. 20,000.",
        "required_documents": "Death Certificate of breadwinner, BPL Proof",
        "application_link": "https://nsap.nic.in/",
        "eligibility_rules": {"income_max": 100000, "state": ["all"]}
    },
    {
        "name": "E-Shram Card Yojana",
        "description": "Centralized database for unorganized sector workers to provide them with accidental insurance and government scheme benefits.",
        "benefits": "Rs 2 lakh accident insurance, direct benefit transfers during disasters.",
        "required_documents": "Aadhaar Card, Active Mobile Number, Bank Account",
        "application_link": "https://eshram.gov.in/",
        "eligibility_rules": {"age_min": 16, "age_max": 59, "occupation": ["Farmer", "Unemployed"], "income_max": 300000, "state": ["all"]}
    },
    {
        "name": "Pre-Matric Scholarship for Minorities",
        "description": "Scholarships to minority community students studying in classes 1 to 10.",
        "benefits": "Admission fees, tuition fees, and maintenance allowance.",
        "required_documents": "Income Certificate, Community Certificate, Previous Marksheet",
        "application_link": "https://scholarships.gov.in/",
        "eligibility_rules": {"age_max": 16, "occupation": ["Student"], "income_max": 100000, "state": ["all"]}
    },
    {
        "name": "PM Jeevan Jyoti Bima Yojana (PMJJBY)",
        "description": "One-year life insurance scheme renewable from year to year offering coverage for death due to any reason.",
        "benefits": "Life cover of Rs. 2 Lakhs at a premium of Rs. 436 per annum.",
        "required_documents": "Aadhaar Card, Bank Account",
        "application_link": "https://jansuraksha.gov.in/",
        "eligibility_rules": {"age_min": 18, "age_max": 50, "state": ["all"]}
    },
    {
        "name": "PM Suraksha Bima Yojana (PMSBY)",
        "description": "Accident insurance scheme offering accidental death and disability cover.",
        "benefits": "Coverage of Rs. 2 lakhs at an annual premium of Rs. 20.",
        "required_documents": "Aadhaar Card, Bank Account",
        "application_link": "https://jansuraksha.gov.in/",
        "eligibility_rules": {"age_min": 18, "age_max": 70, "state": ["all"]}
    },
    {
        "name": "Kanya Sumangala Yojana (Uttar Pradesh)",
        "description": "State scheme providing financial assistance to families on the birth of a girl child to encourage education and health.",
        "benefits": "Total assistance of Rs 15,000 disbursed in six different stages of the girl's life.",
        "required_documents": "Address proof of UP, Parent ID, Income proof",
        "application_link": "https://mksy.up.gov.in/",
        "eligibility_rules": {"income_max": 300000, "state": ["UP"]}
    }
]

def seed_db():
    db: Session = SessionLocal()
    try:
        # Clear existing data so we don't duplicate on re-runs (or just ignore)
        db.query(Scheme).delete()
        for s in schemes_data:
            scheme_obj = Scheme(**s)
            db.add(scheme_obj)
        db.commit()
        print(f"Successfully seeded {len(schemes_data)} schemes!")
    except Exception as e:
        print(f"Error seeding DB: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()
