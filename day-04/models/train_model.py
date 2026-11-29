import pandas as pd
import pickle

from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# Load cleaned dataset
df = pd.read_csv("../dataset/cleaned_hygiene_data.csv")

# Select features and target
X = df.drop("hygiene_risk", axis=1)
y = df["hygiene_risk"]

# Split dataset into training and testing data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Train Decision Tree model
decision_tree = DecisionTreeClassifier(random_state=42)
decision_tree.fit(X_train, y_train)

# Train Random Forest model
random_forest = RandomForestClassifier(
    n_estimators=100, random_state=42
)
random_forest.fit(X_train, y_train)

# Compare model accuracy
dt_predictions = decision_tree.predict(X_test)
rf_predictions = random_forest.predict(X_test)

dt_accuracy = accuracy_score(y_test, dt_predictions)
rf_accuracy = accuracy_score(y_test, rf_predictions)

print("Decision Tree Accuracy:", round(dt_accuracy * 100, 2), "%")
print("Random Forest Accuracy:", round(rf_accuracy * 100, 2), "%")

# Save trained models
with open("decision_tree.pkl", "wb") as file:
    pickle.dump(decision_tree, file)

with open("random_forest.pkl", "wb") as file:
    pickle.dump(random_forest, file)

print("\nBoth models trained and saved successfully!")