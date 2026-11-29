# Day 3 - Data Analysis & Python for AI/ML

## Project Title
Facility Data Analysis and Visualization

## Objective
To inspect, clean, analyze and visualize facility inspection data using Python.

## Technologies Used
- Python
- NumPy
- Pandas
- Matplotlib
- PyCharm

## Project Structure

day-03/
- dataset/
- data-cleaning/
- analysis/
- visualizations/
- README.md

## Dataset Description

The dataset contains facility inspection information such as:
- Facility ID
- Location
- Cleanliness Score
- Odor Score
- Waste Level
- Water Availability
- Footfall
- Complaints
- Inspection Date

## Data Cleaning

The following operations were performed:
1. Identified missing values.
2. Identified and removed duplicate records.
3. Handled missing numerical values using median.
4. Identified and removed invalid records.
5. Detected outliers using the IQR method.
6. Saved the cleaned dataset.

## Data Analysis

The project calculates:
- Mean, minimum and maximum values.
- Statistical summary.
- Location-wise average cleanliness.
- Location-wise total complaints.
- Water availability counts.
- Highest footfall facility.
- Three useful insights.

## Data Visualization

Five visualizations were created:

1. Bar chart - Average cleanliness by location.
2. Bar chart - Total complaints by location.
3. Histogram - Cleanliness score distribution.
4. Scatter plot - Footfall vs complaints.
5. Line chart - Cleanliness score by inspection date.

## Conclusion

This project demonstrates how Python can be used to clean, analyze and visualize facility inspection data.

The analysis helps identify cleanliness levels, complaints, facility usage and possible areas requiring improvement.

## How to Run

1. Install required libraries:

   pip install numpy pandas matplotlib

2. Run the cleaning program:

   data-cleaning/clean_data.py

3. Run the analysis program:

   analysis/data_analysis.py

4. Run the visualization program:

   visualizations/facility_visualization.py