import random
import pandas as pd

random.seed(42)

TEXT_COLS = ["title", "company_profile", "description", "requirements", "benefits"]

SNIPPETS = {
    "registration_fee": [
        "Pay a refundable registration fee of Rs {a} to confirm your seat.",
        "A security deposit of Rs {a} is required before joining.",
        "Candidates must pay Rs {a} as training charges, returned after one month.",
        "Deposit Rs {a} for your ID card and kit to complete onboarding.",
        "A processing fee of Rs {a} must be paid by UPI before the offer letter.",
        "Selected candidates need to transfer Rs {a} as a joining amount.",
    ],
    "sensitive_data": [
        "Send a copy of your Aadhaar card and PAN card to complete verification.",
        "Share your bank account details and ATM card number for salary setup.",
        "Mail your passport scan and Aadhar number along with your resume.",
        "For registration, share the OTP you receive on your phone.",
        "Upload your PAN, Aadhaar and a cancelled cheque on the form.",
        "Please send your debit card photo and bank passbook for payroll.",
    ],
    "urgency_pressure": [
        "Urgent hiring, apply today as only 10 seats are left!",
        "Hurry up, limited seats and the last date is today.",
        "Immediate joining required, the offer closes in 24 hours.",
        "Apply now before the vacancies get filled, only a few seats remain.",
        "Last chance to register today, do not miss this opportunity!",
        "Respond within 2 hours to secure your position.",
    ],
    "hiring_process": [
        "No interview needed, direct selection on WhatsApp.",
        "Contact our HR only on WhatsApp or Telegram to proceed.",
        "Get your offer letter on the same day without any interview.",
        "Selection is done through a chat on Telegram, no calls or meetings.",
        "Send a message on WhatsApp and you will be selected instantly.",
        "No test and no interview, you will receive the joining letter today.",
    ],
    "unrealistic_promises": [
        "100% job guarantee after completing our program.",
        "No experience or skills needed, anyone can earn easily from home.",
        "Guaranteed placement with a high package, no qualification required.",
        "Earn easy money just by typing for 2 hours a day.",
        "Become rich in 3 months with this simple work from home job.",
        "Assured permanent job and bonus for every candidate.",
    ],
    "salary_realism": [
        "Earn Rs {s} per week working from home.",
        "Freshers get a salary of Rs {s} per day with no experience.",
        "Monthly income of Rs {m} guaranteed for beginners.",
        "Get paid Rs {s} for every hour you work, no skills needed.",
        "Earn up to Rs {m} per month on day one as a fresher.",
        "Starting package of Rs {m} per month for trainees with no experience.",
    ],
}
PARAMS = list(SNIPPETS.keys())


def make_text(df):
    return df[TEXT_COLS].fillna("").astype(str).agg(" ".join, axis=1)


def fill(snippet):
    return snippet.format(a=random.choice([499, 999, 1500, 2000, 2500, 5000]),
                          s=random.choice([20000, 30000, 50000, 75000, 100000]),
                          m=random.choice([100000, 150000, 200000, 300000]))


def inject(text, kinds):
    sentences = [fill(random.choice(SNIPPETS[k])) for k in kinds]
    parts = text.split(". ")
    for s in sentences:
        parts.insert(random.randint(0, len(parts)), s)
    return ". ".join(parts)


indian = pd.read_excel("data/Indian_Job_Internship_JDs_500.xlsx", sheet_name="JD_Mega_Dataset")
kaggle = pd.read_csv("data/fake_job_postings.csv")
kaggle = kaggle[kaggle["fraudulent"] == 0].sample(3000, random_state=42)

base = pd.concat([make_text(indian), make_text(kaggle)], ignore_index=True)
base = base[base.str.strip() != ""].drop_duplicates()

rows = []
for text in base:
    rows.append({"text": text, **{p: 0 for p in PARAMS}})
    kinds = random.sample(PARAMS, random.randint(1, 3))
    row = {"text": inject(text, kinds), **{p: 0 for p in PARAMS}}
    for k in kinds:
        row[k] = 1
    rows.append(row)

out = pd.DataFrame(rows)
out.to_csv("data/param_data.csv", index=False)
print("Total rows:", len(out))
print(out[PARAMS].sum())