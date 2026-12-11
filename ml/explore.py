import pandas as pd

df = pd.read_csv("data/fake_job_postings.csv")

print("Shape:", df.shape)
print(df["fraudulent"].value_counts())