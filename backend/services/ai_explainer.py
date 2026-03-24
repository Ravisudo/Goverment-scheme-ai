import os
import hashlib
import json
from sqlalchemy.orm import Session
from openai import OpenAI
from models.models import Scheme, Job, AICache
from schemas.schemas import UserProfile
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", "dummy_key"))

def generate_profile_hash(user: UserProfile) -> str:
    # Creates a unique hash for the user traits to cache responses
    user_dict = user.model_dump(exclude_none=True)
    user_str = json.dumps(user_dict, sort_keys=True)
    return hashlib.md5(user_str.encode()).hexdigest()

def get_item_explanation(db: Session, item_id: str, item_type: str, item_name: str, item_details: str, user: UserProfile, language: str = "Hinglish") -> str:
    """
    Checks cache first, then calls OpenAI API if not found.
    Controls cost by strictly caching identical requests.
    item_type must be either 'scheme' or 'job'.
    """
    user_hash = generate_profile_hash(user)

    # Check cache
    cached = db.query(AICache).filter_by(item_id=item_id, item_type=item_type, user_profile_hash=user_hash).first()
    
    if cached:
        if language == "Hindi" and cached.explanation_hindi:
            return cached.explanation_hindi
        if language == "Hinglish" and cached.explanation_hinglish:
            return cached.explanation_hinglish

    # If no cache or missing language, call OpenAI
    sys_prompt = f"You are an assistant explaining government {item_type}s to rural Indian citizens. Use simple EXACTLY {language}. " \
                 "CRITICAL RULES:\n" \
                 "1. You MUST ALWAYS start with: 'आप योग्य हो सकते हैं क्योंकि' (if Hindi) or 'Aap yogya ho sakte hain kyonki' (if Hinglish).\n" \
                 "2. You MUST NEVER say 'आप eligible हैं' or definitively confirm eligibility.\n" \
                 "3. Be highly encouraging, use emojis. Keep text very short. Do not use complex words.\n" \
                 "4. Provide simple step-by-step next steps.\n" \
                 "5. IMPORTANT FINAL YEAR RULE: If you see 'Match: conditional' in the details, you MUST add exactly this warning: '⚠ आप अंतिम वर्ष में हैं — आवेदन कर सकते हैं, लेकिन शर्तें जांचें'."
    
    user_prompt = f"Explain the {item_type} '{item_name}' (Details: {item_details}) to a user with these details: {user.model_dump(exclude_none=True)}."

    # Create a realistic mock response if API key is not present
    if not os.getenv("OPENAI_API_KEY") or os.getenv("OPENAI_API_KEY") == "dummy_key":
        match_cond = "Match: conditional" in item_details
        
        if language == "Hindi":
            response = f"🤖 आप योग्य हो सकते हैं क्योंकि आपकी प्रोफाइल '{item_name}' से मेल खाती है! 🎉\n\n"
            if match_cond:
                response += "⚠ आप अंतिम वर्ष में हैं — आवेदन कर सकते हैं, लेकिन शर्तें जांचें\n\n"
            response += "👉 अगला कदम: लिंक पर क्लिक करें और आधिकारिक वेबसाइट पर आवेदन करें।"
        else:
            response = f"🤖 Aap yogya ho sakte hain kyonki aapki profile '{item_name}' se match karti hai! 🎉\n\n"
            if match_cond:
                response += "⚠ Aap final year mein hain — apply kar sakte hain, par shartein check karein.\n\n"
            response += "👉 Next step: Link par click karein aur official website par apply karein."
    else:
        try:
            completion = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": sys_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                max_tokens=200,
                temperature=0.3
            )
            response = completion.choices[0].message.content
        except Exception as e:
            response = f"Could not generate AI explanation. Please check details manually. Error: {e}"

    # Global Legal Warning appended locally to ensure compliance even if AI hallucinates it away
    warning = "\n\n⚠️ यह AI केवल जानकारी देता है। कृपया आधिकारिक सरकारी वेबसाइट से सत्यापन करें।" if language == "Hindi" else "\n\n⚠️ Disclaimer: This AI provides info only. Verify from official gov platforms."
    final_response = response.strip() + warning

    # Save to Cache
    if not cached:
        cached = AICache(item_id=item_id, item_type=item_type, user_profile_hash=user_hash)
        db.add(cached)
    
    if language == "Hindi":
        cached.explanation_hindi = final_response
    else:
        cached.explanation_hinglish = final_response
        
    db.commit()

    return final_response
