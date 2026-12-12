import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from ml.predict import predict_risk, predict_params
from backend.rules import check_email, find_email, check_company_name
from backend.presence import check_presence

app = FastAPI()

allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
if frontend_url := os.getenv("FRONTEND_URL"):
    allowed_origins.append(frontend_url.rstrip("/"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)


class JobInput(BaseModel):
    text: str
    company: str = ""
    email: str = ""


def risk_band(score):
    if score <= 20:
        return "Looks genuine"
    if score <= 40:
        return "Low risk"
    if score <= 60:
        return "Suspicious (verify first)"
    if score <= 80:
        return "High risk"
    return "Very high risk"


def text_risk(score):
    value = int(round(score / 10))
    reason = ("The overall wording is similar to risky posts." if value >= 5
              else "The overall wording is mostly like normal posts.")
    return {"parameter": "jd_text_risk", "score": value, "reason": reason}
def final_score(params):
    total = sum(p["score"] for p in params)
    strong = [p["parameter"] for p in params if p["score"] >= 8]
    if len(strong) >= 3:
        return max(total, 81)
    if len(strong) == 2 or "registration_fee" in strong or "sensitive_data" in strong:
        return max(total, 61)
    return total

@app.get("/")
def home():
    return {"message": "Fraud Job Detector API is running"}


@app.post("/analyze")
def analyze(job: JobInput):
    ml = predict_risk(job.text)
    email = job.email or find_email(job.text)
    params = predict_params(job.text) + [
        text_risk(ml["score"]),
        check_email(email, job.company),
        check_company_name(job.company),
        check_presence(job.text, job.company, email),
    ]
    total = final_score(params)
    return {
        "total_score": total,
        "risk_band": risk_band(total),
        "risky_words": ml["risky_words"],
        "parameters": params,
    }


if __name__ == "__main__":
    samples = [
        "Earn Rs 50,000 per week working from home. No experience needed. "
        "Pay Rs 2000 registration fee. Send Aadhaar card on WhatsApp. Limited seats, apply today!",
        "We are hiring a Software Engineer Intern in Bengaluru. You will build REST APIs. "
        "Knowledge of Python and SQL is required. Stipend is Rs 25,000 per month. "
        "Shortlisted candidates will have two technical interviews.",
    ]
    for text in samples:
        out = analyze(JobInput(text=text))
        print(out["total_score"], out["risk_band"], len(out["parameters"]), "parameters")