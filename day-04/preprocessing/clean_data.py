import pandas as pd

# Load dataset
df = pd.read_csv("../dataset/facility_hygiene_data.csv")

print("Original Dataset Shape:", df.shape)

# Check missing values
print("\nMissing Values:")
print(df.isnull().sum())

# Remove duplicate records
df = df.drop_duplicates()

# Remove rows containing missing values
df = df.dropna()

# Save cleaned dataset
df.to_csv("../dataset/cleaned_hygiene_data.csv", index=False)

print("\nData cleaning completed successfully!")
print("Cleaned Dataset Shape:", df.shape)
print("\nCleaned Dataset Preview:")
print(df.head())