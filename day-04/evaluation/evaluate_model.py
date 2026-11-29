import pandas as pd
import pickle

from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report
)

# Load cleaned dataset
df = pd.read_csv("../dataset/cleaned_hygiene_data.csv")

X = df.drop("hygiene_risk", axis=1)
y = df["hygiene_risk"]

# Split dataset using the same settings as training
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Load Random Forest model
with open("../models/random_forest.pkl", "rb") as file:
    model = pickle.load(file)

# Make predictions
predictions = model.predict(X_test)

# Calculate evaluation metrics
print("MODEL EVALUATION - RANDOM FOREST")
print("--------------------------------")

print("Accuracy:", round(accuracy_score(y_test, predictions), 2))
print("Precision:", round(precision_score(
    y_test, predictions, average="weighted", zero_division=0
), 2))
print("Recall:", round(recall_score(
    y_test, predictions, average="weighted", zero_division=0
), 2))
print("F1 Score:", round(f1_score(
    y_test, predictions, average="weighted", zero_division=0
), 2))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, predictions, labels=["Low", "Medium", "High"]))

print("\nClassification Report:")
print(classification_report(y_test, predictions, zero_division=0))