import pickle
import random
import re
import pandas as pd
from ml.embedder import Embedder
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_recall_fscore_support

from ml.snippets import SNIPPETS, PARAMS, fill, hard_normal

TEXT_COLS = ["title", "company_profile", "description", "requirements", "benefits"]


def split_sentences(text):
    text = re.sub(r"\bRs\.", "Rs", str(text))
    parts = re.split(r"(?<=[.!?])\s+|\n+|•", text)
    return [p.strip() for p in parts if 8 <= len(p.strip()) <= 300]


def real_sentences():
    indian = pd.read_excel("data/Indian_Job_Internship_JDs_500.xlsx", sheet_name="JD_Mega_Dataset")
    kaggle = pd.read_csv("data/fake_job_postings.csv")
    kaggle = kaggle[kaggle["fraudulent"] == 0].sample(3000, random_state=42)
    sentences = []
    for df in (indian, kaggle):
        for text in df[TEXT_COLS].fillna("").astype(str).agg(" ".join, axis=1):
            sentences += split_sentences(text)
    sentences = list(dict.fromkeys(sentences))
    random.shuffle(sentences)
    return sentences


def build(param, wordings, normal):
    texts, labels = [], []
    for name in PARAMS:
        for snippet in wordings[name]:
            for _ in range(30):
                texts.append(fill(snippet))
                labels.append(1 if name == param else 0)
    extra = normal + hard_normal()
    return texts + extra, labels + [0] * len(extra)


def train(texts, labels, vectorizer):
    model = LogisticRegression(class_weight="balanced", C=5, max_iter=1000)
    model.fit(vectorizer.transform(texts), labels)
    return model


def main():
    random.seed(42)
    normal = real_sentences()
    train_normal, test_normal = normal[:6000], normal[6000:8000]
    train_words = {p: SNIPPETS[p][:4] for p in PARAMS}
    test_words = {p: SNIPPETS[p][4:] for p in PARAMS}

    # 1) Honest test: wordings the model has never seen
    vec = Embedder()
    vec.fit(build(PARAMS[0], train_words, train_normal)[0])
    for p in PARAMS:
        model = train(*build(p, train_words, train_normal), vec)
        x, y = build(p, test_words, test_normal)
        pred = model.predict(vec.transform(x))
        pr, rc, f1, _ = precision_recall_fscore_support(y, pred, average="binary", zero_division=0)
        print(f"{p:22} precision={pr:.2f} recall={rc:.2f} f1={f1:.2f}")

    # 2) Final models: use all wordings
    vec = Embedder()
    vec.fit(build(PARAMS[0], SNIPPETS, train_normal)[0])
    models = {p: train(*build(p, SNIPPETS, train_normal), vec) for p in PARAMS}

    with open("ml/param_vectorizer.pkl", "wb") as f:
        pickle.dump(vec, f)
    with open("ml/param_models.pkl", "wb") as f:
        pickle.dump(models, f)
    print("Saved models")


if __name__ == "__main__":
    main()