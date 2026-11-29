import pandas as pd
import random

random.seed(42)

data = []

for i in range(200):
    cleanliness_score = random.randint(1, 10)
    odor_score = random.randint(1, 10)
    waste_level = random.randint(1, 10)
    complaints = random.randint(0, 15)
    footfall = random.randint(10, 500)
    hours_since_cleaning = random.randint(1, 24)

    risk_score = (
        (10 - cleanliness_score) +
        odor_score +
        waste_level +
        complaints +
        (hours_since_cleaning / 2)
    )

    if risk_score >= 34:
        hygiene_risk = "High"
    elif risk_score >= 22:
        hygiene_risk = "Medium"
    else:
        hygiene_risk = "Low"

    data.append([
        cleanliness_score,
        odor_score,
        waste_level,
        complaints,
        footfall,
        hours_since_cleaning,
        hygiene_risk
    ])

columns = [
    "cleanliness_score",
    "odor_score",
    "waste_level",
    "complaints",
    "footfall",
    "hours_since_cleaning",
    "hygiene_risk"
]

df = pd.DataFrame(data, columns=columns)

df.to_csv("facility_hygiene_data.csv", index=False)

print("Dataset created successfully!")
print(df.head())
print("\nDataset shape:", df.shape)