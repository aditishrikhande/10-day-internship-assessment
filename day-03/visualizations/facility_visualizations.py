import pandas as pd
import matplotlib.pyplot as plt

# Load cleaned dataset
df = pd.read_csv("../dataset/cleaned_facility_data.csv")

# Calculate location-wise statistics
location_cleanliness = df.groupby("location")["cleanliness_score"].mean()
location_complaints = df.groupby("location")["complaints"].sum()

# 1. Bar Chart - Average Cleanliness by Location
plt.figure(figsize=(8, 5))
location_cleanliness.plot(kind="bar", color="skyblue")
plt.title("Average Cleanliness Score by Location")
plt.xlabel("Location")
plt.ylabel("Average Cleanliness Score")
plt.tight_layout()
plt.savefig("bar_chart_cleanliness.png")
plt.show()

# 2. Bar Chart - Total Complaints by Location
plt.figure(figsize=(8, 5))
location_complaints.plot(kind="bar", color="orange")
plt.title("Total Complaints by Location")
plt.xlabel("Location")
plt.ylabel("Total Complaints")
plt.tight_layout()
plt.savefig("bar_chart_complaints.png")
plt.show()

# 3. Histogram - Cleanliness Score Distribution
plt.figure(figsize=(8, 5))
plt.hist(df["cleanliness_score"], bins=8, color="green", edgecolor="black")
plt.title("Distribution of Cleanliness Scores")
plt.xlabel("Cleanliness Score")
plt.ylabel("Number of Facilities")
plt.tight_layout()
plt.savefig("histogram_cleanliness.png")
plt.show()

# 4. Scatter Plot - Footfall vs Complaints
plt.figure(figsize=(8, 5))
plt.scatter(df["footfall"], df["complaints"], color="red")
plt.title("Footfall vs Complaints")
plt.xlabel("Footfall")
plt.ylabel("Complaints")
plt.tight_layout()
plt.savefig("scatter_footfall_complaints.png")
plt.show()

# 5. Additional Visualization - Line Chart
plt.figure(figsize=(9, 5))
plt.plot(
    df["inspection_date"],
    df["cleanliness_score"],
    marker="o",
    color="purple"
)
plt.title("Cleanliness Score by Inspection Date")
plt.xlabel("Inspection Date")
plt.ylabel("Cleanliness Score")
plt.xticks(rotation=45)
plt.tight_layout()
plt.savefig("line_chart_cleanliness.png")
plt.show()

print("All five visualizations created successfully!")