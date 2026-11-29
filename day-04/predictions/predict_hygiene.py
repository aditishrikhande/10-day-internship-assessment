import pickle
import pandas as pd

# Load the trained Random Forest model
with open("../models/random_forest.pkl", "rb") as file:
    model = pickle.load(file)

# Enter facility details
new_facility = pd.DataFrame([{
    "cleanliness_score": 4,
    "odor_score": 8,
    "waste_level": 7,
    "complaints": 10,
    "footfall": 300,
    "hours_since_cleaning": 12
}])

# Predict hygiene risk
prediction = model.predict(new_facility)

print("FACILITY HYGIENE RISK PREDICTION")
print("--------------------------------")
print("Predicted Hygiene Risk:", prediction[0])