import pandas as pd
import numpy as np

# Read the original dataset
df = pd.read_csv("../dataset/facility_data.csv")

print("ORIGINAL DATASET")
print(df)

# 1. Check missing values
print("\nMISSING VALUES")
print(df.isnull().sum())

# 2. Check duplicate records
print("\nDUPLICATE RECORDS")
print(df.duplicated().sum())

# 3. Remove duplicate records
df = df.drop_duplicates()

# 4. Handle missing numerical values
numeric_columns = [
    "cleanliness_score",
    "odor_score",
    "waste_level",
    "footfall",
    "complaints"
]

for column in numeric_columns:
    df[column] = df[column].fillna(df[column].median())

# 5. Identify invalid values
invalid_cleanliness = ~df["cleanliness_score"].between(0, 100)
invalid_odor = ~df["odor_score"].between(0, 100)
invalid_waste = ~df["waste_level"].between(0, 100)
invalid_footfall = df["footfall"] < 0
invalid_complaints = df["complaints"] < 0
invalid_water = ~df["water_availability"].isin(["Yes", "No"])

invalid_rows = (
    invalid_cleanliness |
    invalid_odor |
    invalid_waste |
    invalid_footfall |
    invalid_complaints |
    invalid_water
)

print("\nINVALID RECORDS")
print(df[invalid_rows])

# Remove invalid records
df = df[~invalid_rows].copy()

# 6. Identify outliers using IQR
Q1 = df["footfall"].quantile(0.25)
Q3 = df["footfall"].quantile(0.75)
IQR = Q3 - Q1

lower_limit = Q1 - 1.5 * IQR
upper_limit = Q3 + 1.5 * IQR

outliers = df[
    (df["footfall"] < lower_limit) |
    (df["footfall"] > upper_limit)
]

print("\nFOOTFALL OUTLIERS")
print(outliers)

# 7. Save cleaned dataset
df.to_csv("../dataset/cleaned_facility_data.csv", index=False)

print("\nDATA CLEANING COMPLETED")
print("Cleaned dataset saved successfully!")
print("Final number of records:", len(df))