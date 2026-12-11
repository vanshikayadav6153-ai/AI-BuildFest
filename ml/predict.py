import joblib
import re

vectorizer = joblib.load("ml/vectorizer.pkl")
model = joblib.load("ml/model.pkl")


def predict_risk(text: str) -> dict:
    vec = vectorizer.transform([text])
    prob = model.predict_proba(vec)[0][1]
    score = round(prob * 100)

    words = vectorizer.get_feature_names_out()
    weights = model.coef_[0]
    row = vec.tocoo()
    contrib = [(words[c], v * weights[c]) for c, v in zip(row.col, row.data)]
    contrib.sort(key=lambda x: x[1], reverse=True)
    risky_words = [w for w, s in contrib[:5] if s > 0]

    return {"score": score, "risky_words": risky_words}
param_vectorizer = joblib.load("ml/param_vectorizer.pkl")
param_models = joblib.load("ml/param_models.pkl")

MESSAGES = {
    "registration_fee": ("No upfront fee is mentioned.", "It seems to ask for money upfront"),
    "sensitive_data": ("No sensitive data is asked.", "It seems to ask for sensitive data"),
    "urgency_pressure": ("No pressure tactics found.", "It seems to push you to act fast"),
    "hiring_process": ("The hiring process looks normal.", "The hiring process looks unusual"),
    "unrealistic_promises": ("No unrealistic promises found.", "It seems to make unrealistic promises"),
    "salary_realism": ("The salary looks reasonable.", "The salary looks unrealistic"),
}


def predict_params(text: str) -> list:
    full = param_vectorizer.transform([text])
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+|\n+", text)
                 if len(s.strip()) > 15]
    sent_vec = param_vectorizer.transform(sentences) if sentences else None

    results = []
    for name, model in param_models.items():
        score = round(model.predict_proba(full)[0][1] * 10)
        ok_msg, flag_msg = MESSAGES[name]
        if score >= 3 and sentences:
            best = model.predict_proba(sent_vec)[:, 1].argmax()
            reason = f'{flag_msg}: "{sentences[best][:150]}"'
        else:
            reason = ok_msg
        results.append({"parameter": name, "score": score, "reason": reason})
    return results

if __name__ == "__main__":
    sample = ("Earn Rs 50,000 per week working from home. No experience needed. "
              "Pay Rs 2000 registration fee. Send Aadhaar card on WhatsApp. "
              "Limited seats, apply today!")
    print(predict_risk(sample))