import pandas as pd
import numpy as np

# Load cleaned dataset
df = pd.read_csv("../dataset/cleaned_facility_data.csv")

print("FACILITY DATA ANALYSIS")
print("======================")

# 1. Display dataset information
print("\nDATASET INFORMATION")
print(df.info())

# 2. Calculate statistical values
print("\nSTATISTICAL SUMMARY")
print(df.describe())

# 3. Average cleanliness score
print("\nAVERAGE CLEANLINESS SCORE:")
print(df["cleanliness_score"].mean())

# 4. Average odor score
print("\nAVERAGE ODOR SCORE:")
print(df["odor_score"].mean())

# 5. Average waste level
print("\nAVERAGE WASTE LEVEL:")
print(df["waste_level"].mean())

# 6. Location-wise analysis
print("\nLOCATION-WISE AVERAGE CLEANLINESS")
print(df.groupby("location")["cleanliness_score"].mean())

# 7. Location-wise complaints
print("\nLOCATION-WISE TOTAL COMPLAINTS")
print(df.groupby("location")["complaints"].sum())

# 8. Water availability
print("\nWATER AVAILABILITY")
print(df["water_availability"].value_counts())

# 9. Highest footfall
print("\nFACILITY WITH HIGHEST FOOTFALL")
print(df.loc[df["footfall"].idxmax()])

# 10. Three useful insights
print("\nTHREE USEFUL INSIGHTS")

print("1. Location with lowest average cleanliness:")
print(df.groupby("location")["cleanliness_score"].mean().idxmin())

print("2. Location with highest total complaints:")
print(df.groupby("location")["complaints"].sum().idxmax())

print("3. Location with highest average footfall:")
print(df.groupby("location")["footfall"].mean().idxmax())

print("\nANALYSIS COMPLETED SUCCESSFULLY!")