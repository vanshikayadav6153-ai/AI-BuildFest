from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from ml.predict import predict_risk
from backend.rules import run_all_rules, check_email, find_email, check_company_name
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class JobInput(BaseModel):
    text: str
    company: str = ""
    email: str = ""


@app.post("/analyze")
def analyze(job: JobInput):
    ml = predict_risk(job.text)
    email = job.email or find_email(job.text)
    params = run_all_rules(job.text) + [check_email(email, job.company),
                                        check_company_name(job.company)]
    return {**ml, "parameters": params}