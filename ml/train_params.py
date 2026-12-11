import pandas as pd
import joblib
from sklearn.model_selection import GroupShuffleSplit
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report

PARAMS = ["registration_fee", "sensitive_data", "urgency_pressure",
          "hiring_process", "unrealistic_promises", "salary_realism"]

data = pd.read_csv("data/param_data.csv")
groups = data.index // 2

splitter = GroupShuffleSplit(n_splits=1, test_size=0.2, random_state=42)
train_idx, test_idx = next(splitter.split(data, groups=groups))
train, test = data.iloc[train_idx], data.iloc[test_idx]

vectorizer = TfidfVectorizer(stop_words="english", max_features=20000, ngram_range=(1, 2))
X_train = vectorizer.fit_transform(train["text"])
X_test = vectorizer.transform(test["text"])

models = {}
for p in PARAMS:
    model = LogisticRegression(class_weight="balanced", max_iter=1000)
    model.fit(X_train, train[p])
    models[p] = model
    print("=====", p, "=====")
    print(classification_report(test[p], model.predict(X_test)))

joblib.dump(vectorizer, "ml/param_vectorizer.pkl")
joblib.dump(models, "ml/param_models.pkl")