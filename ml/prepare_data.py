import pandas as pd

TEXT_COLS = ["title", "company_profile", "description", "requirements", "benefits"]


def make_text(df):
    return df[TEXT_COLS].fillna("").astype(str).agg(" ".join, axis=1)


# Kaggle data (real + fake)
kaggle = pd.read_csv("data/fake_job_postings.csv")
kaggle_df = pd.DataFrame({"text": make_text(kaggle), "label": kaggle["fraudulent"]})

# Your Indian data (all real, so label 0)
indian = pd.read_excel("data/Indian_Job_Internship_JDs_500.xlsx", sheet_name="JD_Mega_Dataset")
indian_df = pd.DataFrame({"text": make_text(indian), "label": 0})

# Merge, clean, save
data = pd.concat([kaggle_df, indian_df], ignore_index=True)
data = data[data["text"].str.strip() != ""]
data = data.drop_duplicates(subset="text")
data.to_csv("data/clean_data.csv", index=False)

print("Total rows:", len(data))
print(data["label"].value_counts())