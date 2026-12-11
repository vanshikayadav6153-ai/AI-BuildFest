from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Fraud Job Detector is running"}