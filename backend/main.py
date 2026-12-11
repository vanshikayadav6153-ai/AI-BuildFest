from fastapi import FastAPI
from pydantic import BaseModel
from ml.predict import predict_risk

app = FastAPI()


class JobInput(BaseModel):
    text: str


@app.get("/")
def home():
    return {"message": "Fraud Job Detector is running"}


@app.post("/analyze")
def analyze(job: JobInput):
    return predict_risk(job.text)