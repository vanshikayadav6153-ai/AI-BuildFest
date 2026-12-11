import re
import joblib

from ml.train_params import split_sentences

vectorizer = joblib.load("ml/vectorizer.pkl")
model = joblib.load("ml/model.pkl")
param_vectorizer = joblib.load("ml/param_vectorizer.pkl")
param_models = joblib.load("ml/param_models.pkl")

MESSAGES = {
    "registration_fee": ("No upfront fee found.", "It seems to ask for money upfront"),
    "sensitive_data": ("No request for sensitive data found.", "It seems to ask for sensitive data"),
    "urgency_pressure": ("No pressure tactics found.", "It seems to push you to act fast"),
    "hiring_process": ("No unusual hiring process found.", "The hiring process looks unusual"),
    "unrealistic_promises": ("No unrealistic promises found.", "It seems to make unrealistic promises"),
    "salary_realism": ("No unrealistic salary claim found.", "The salary claim looks unrealistic"),
}


def predict_risk(text: str) -> dict:
    vec = vectorizer.transform([text])
    score = round(model.predict_proba(vec)[0][1] * 100)

    words = vectorizer.get_feature_names_out()
    weights = model.coef_[0]
    row = vec.tocoo()
    contrib = [(words[c], v * weights[c]) for c, v in zip(row.col, row.data)]
    contrib.sort(key=lambda x: x[1], reverse=True)
    risky_words = [w for w, s in contrib[:5] if s > 0]

    return {"score": score, "risky_words": risky_words}


def predict_params(text: str) -> list:
    sentences = split_sentences(text)
    vectors = param_vectorizer.transform(sentences) if sentences else None

    results = []
    for name, clf in param_models.items():
        ok_msg, flag_msg = MESSAGES[name]
        score, reason = 0, ok_msg
        if sentences:
            probs = clf.predict_proba(vectors)[:, 1]
            best = probs.argmax()
            score = int(round(probs[best] * 10))
            if score >= 5:
                reason = f'{flag_msg}: "{sentences[best][:150]}"'
        results.append({"parameter": name, "score": score, "reason": reason})
    return results


if __name__ == "__main__":
    samples = {
        "SCAM": ("Earn Rs 50,000 per week working from home. No experience needed. "
                 "Pay Rs 2000 registration fee. Send Aadhaar card on WhatsApp. "
                 "Limited seats, apply today!"),
        "GENUINE": ("We are hiring a Software Engineer Intern in Bengaluru. "
                    "You will build REST APIs with our backend team. "
                    "Knowledge of Python and SQL is required. Stipend is Rs 25,000 per month. "
                    "Shortlisted candidates will have two technical interviews."),
    }
    for label, text in samples.items():
        print(label)
        for r in predict_params(text):
            print(" ", r["parameter"], r["score"], r["reason"])