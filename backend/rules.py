import re

from rapidfuzz import fuzz
def _find(text, words):
    return [w for w in words if re.search(r"\b" + re.escape(w) + r"\b", text)]


def _result(name, found, per_hit, ok_msg, flag_msg):
    score = min(10, len(found) * per_hit)
    reason = flag_msg + ", ".join(found) + "." if found else ok_msg
    return {"parameter": name, "score": score, "reason": reason}


def check_fee(text):
    words = ["registration fee", "security deposit", "training fee", "kit charges",
             "processing fee", "joining fee", "refundable"]
    return _result("registration_fee", _find(text, words), 5,
                   "No upfront fee is mentioned.", "It asks for money upfront: ")


def check_sensitive(text):
    words = ["aadhaar", "aadhar", "pan card", "bank account", "bank details",
             "otp", "cvv", "passport", "atm pin", "debit card"]
    return _result("sensitive_data", _find(text, words), 4,
                   "No sensitive data is asked.", "It asks for sensitive data: ")


def check_urgency(text):
    words = ["urgent", "apply today", "limited seats", "seats left", "hurry",
             "immediate joining", "last date today"]
    return _result("urgency_pressure", _find(text, words), 4,
                   "No pressure tactics found.", "It pushes you to act fast: ")


def check_process(text):
    words = ["whatsapp", "telegram", "no interview", "without interview",
             "same day", "direct selection"]
    return _result("hiring_process", _find(text, words), 4,
                   "The hiring process looks normal.", "The hiring process looks unusual: ")


def check_promises(text):
    words = ["100% job guarantee", "job guarantee", "guaranteed", "no experience needed",
             "no skills required", "easy money", "earn from home"]
    return _result("unrealistic_promises", _find(text, words), 4,
                   "No unrealistic promises found.", "It makes unrealistic promises: ")


def check_salary(text):
    match = re.search(r"(?:rs\.?|inr|₹)\s*([\d,]+)\s*(?:/|per)\s*(week|day|month)", text)
    if not match:
        return {"parameter": "salary_realism", "score": 0,
                "reason": "No clear salary amount found."}
    amount = int(match.group(1).replace(",", ""))
    monthly = amount * {"week": 4, "day": 30, "month": 1}[match.group(2)]
    beginner = any(w in text for w in ["no experience", "fresher", "intern"])
    if monthly >= 100000:
        return {"parameter": "salary_realism", "score": 10,
                "reason": f"Pay of about Rs {monthly:,} per month looks unrealistic."}
    if monthly >= 50000 and beginner:
        return {"parameter": "salary_realism", "score": 8,
                "reason": f"Pay of about Rs {monthly:,} per month is too high for a beginner role."}
    return {"parameter": "salary_realism", "score": 0,
            "reason": "The salary looks reasonable."}


def run_all_rules(text):
    text = text.lower()
    return [check_salary(text), check_fee(text), check_sensitive(text),
            check_urgency(text), check_process(text), check_promises(text)]
FREE_MAIL = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com",
             "rediffmail.com", "protonmail.com"]


def find_email(text):
    match = re.search(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", text)
    return match.group(0) if match else ""


def check_email(email, company):
    if not email:
        return {"parameter": "recruiter_email", "score": 3,
                "reason": "No recruiter email was given, so it cannot be checked."}
    domain = email.lower().split("@")[-1]
    if domain in FREE_MAIL:
        return {"parameter": "recruiter_email", "score": 7,
                "reason": f"A free email ({domain}) is used instead of a company email."}
    name = re.sub(r"[^a-z0-9]", "", company.lower())
    clean_domain = re.sub(r"[^a-z0-9]", "", domain)
    if name and name[:4] not in clean_domain:
        return {"parameter": "recruiter_email", "score": 5,
                "reason": "The email domain does not match the company name."}
    return {"parameter": "recruiter_email", "score": 0,
            "reason": "The email looks like a proper company email."}
BRANDS = ["google", "microsoft", "amazon", "infosys", "wipro", "accenture",
          "cognizant", "deloitte", "flipkart", "swiggy", "zomato", "paytm",
          "oracle", "adobe", "capgemini", "samsung", "reliance"]

SUFFIXES = {"technologies", "technology", "pvt", "ltd", "private", "limited",
            "inc", "solutions", "services", "india", "corp", "company", "group"}


def check_company_name(company):
    words = [w for w in re.sub(r"[^a-z0-9 ]", " ", company.lower()).split()
             if w not in SUFFIXES]
    if not words:
        return {"parameter": "company_name", "score": 0,
                "reason": "No company name was given."}
    name = words[0]
    best, best_score = "", 0
    for brand in BRANDS:
        s = fuzz.ratio(name, brand)
        if s > best_score:
            best, best_score = brand, s
    if 85 <= best_score < 100:
        return {"parameter": "company_name", "score": 10,
                "reason": f'The name "{company}" looks like a copy of "{best.title()}".'}
    return {"parameter": "company_name", "score": 0,
            "reason": "The company name does not copy a famous brand."}