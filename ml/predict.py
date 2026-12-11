import joblib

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


if __name__ == "__main__":
    sample = ("Earn Rs 50,000 per week working from home. No experience needed. "
              "Pay Rs 2000 registration fee. Send Aadhaar card on WhatsApp. "
              "Limited seats, apply today!")
    print(predict_risk(sample))