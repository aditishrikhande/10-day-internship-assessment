# Day 4 - Machine Learning Assessment

## 1. Project Title
Facility Hygiene Risk Prediction Using Machine Learning

## 2. Objective
To develop a Machine Learning model that predicts facility hygiene risk based on cleanliness, odor, waste level, complaints, footfall and hours since cleaning.

## 3. Dataset
A synthetic dataset containing 200 records was generated for this project.

### Features:
- Cleanliness Score
- Odor Score
- Waste Level
- Complaints
- Footfall
- Hours Since Cleaning

### Target:
Hygiene Risk (Low, Medium, High)

## 4. Data Preprocessing
- Loaded the dataset using Pandas.
- Checked missing values.
- Removed duplicate records.
- Removed rows containing missing values.
- Saved the cleaned dataset.

## 5. Machine Learning Algorithms
Two classification algorithms were used:

1. Decision Tree Classifier
2. Random Forest Classifier

The dataset was divided into 80% training data and 20% testing data.

## 6. Model Comparison

| Algorithm | Accuracy |
|---|---|
| Decision Tree | 65% |
| Random Forest | 77% |

Random Forest was selected because it achieved better accuracy.

## 7. Model Evaluation

Final Random Forest evaluation results:

- Accuracy: 78%
- Precision: 79%
- Recall: 78%
- F1 Score: 77%

A confusion matrix and classification report were also generated.

## 8. Prediction
A sample facility record was given to the trained Random Forest model.

Input:
- Cleanliness Score: 4
- Odor Score: 8
- Waste Level: 7
- Complaints: 10
- Footfall: 300
- Hours Since Cleaning: 12

Output:

Predicted Hygiene Risk: HIGH

## 9. Problems Encountered
- Initially, the dataset did not contain all three risk categories in the test data.
- The risk classification thresholds were adjusted.
- The dataset was regenerated and cleaned.
- Both models were retrained and evaluated.

## 10. Possible Improvements
- Use real-world facility inspection data.
- Collect more training records.
- Improve feature selection.
- Tune model parameters.
- Test additional Machine Learning algorithms.

## 11. Conclusion
The project successfully developed a Machine Learning model to predict facility hygiene risk.

Two algorithms were compared, and Random Forest performed better than Decision Tree. The final Random Forest model achieved 78% accuracy and successfully predicted the hygiene risk of a sample facility.

## 12. Technologies Used
- Python
- Pandas
- Scikit-learn
- PyCharm
- Machine Learning
-