from pymongo import MongoClient
import pandas as pd

from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split, cross_val_score

from sklearn.ensemble import RandomForestClassifier

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score, 
    confusion_matrix
)


# MongoDB Connection

client = MongoClient("mongodb://localhost:27017/")

db = client["employee_attrition_db"]

employees = db["employees"]


# Fetch Data

data = list(employees.find({}, {"_id":0}))

df = pd.DataFrame(data)


print(df.head())

print("Dataset Shape:", df.shape)

print("Columns:", df.columns)



# Convert Department Text into Numbers

le = LabelEncoder()

df["department"] = le.fit_transform(df["department"])



# Select Features

X = df[
[
"age",
"salary",
"department",
"experience"
]
]


# Target

y = df["attrition"]



# Train Test Split

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)


print("Training Data:", len(X_train))

print("Testing Data:", len(X_test))



# Random Forest Model

model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)


model.fit(
    X_train,
    y_train
)



# Prediction

predictions = model.predict(X_test)



# K Fold Validation

scores = cross_val_score(
    model,
    X,
    y,
    cv=5
)


print("\nK Fold Scores:")
print(scores)

print("Average Score:", scores.mean())



# Accuracy

accuracy = accuracy_score(
    y_test,
    predictions
)


# Precision

precision = precision_score(
    y_test,
    predictions
)


# Recall

recall = recall_score(
    y_test,
    predictions
)


# F1 Score

f1 = f1_score(
    y_test,
    predictions
)


# Confusion Matrix

cm = confusion_matrix(
    y_test,
    predictions
)



print("\n----- MODEL EVALUATION -----")

print("Accuracy :", accuracy)

print("Precision :", precision)

print("Recall :", recall)

print("F1 Score :", f1)


print("\nConfusion Matrix")

print(cm)
import matplotlib.pyplot as plt
import seaborn as sns

sns.heatmap(
cm,
annot=True,
fmt="d"
)

plt.title("Confusion Matrix")
plt.xlabel("Predicted")
plt.ylabel("Actual")
plt.show()
from sklearn.metrics import roc_curve
from sklearn.metrics import auc

probs = model.predict_proba(X_test)

fpr,tpr,thresholds = roc_curve(
y_test,
probs[:,1]
)

roc_auc = auc(fpr,tpr)

print("AUC:",roc_auc)
plt.figure()

plt.plot(
fpr,
tpr,
label=f"AUC = {roc_auc:.2f}"
)

plt.plot([0,1],[0,1])

plt.xlabel("False Positive Rate")
plt.ylabel("True Positive Rate")

plt.title("ROC Curve")

plt.legend()

plt.show()
from sklearn.model_selection import GridSearchCV

param_grid = {
'n_estimators':[50,100,200],
'max_depth':[5,10,20]
}

grid = GridSearchCV(
RandomForestClassifier(),
param_grid,
cv=5
)

grid.fit(
X_train,
y_train
)

print(grid.best_params_)
best_model = RandomForestClassifier(
n_estimators=200,
max_depth=10
)

best_model.fit(
X_train,
y_train
)
import joblib

joblib.dump(
best_model,
"model/attrition_model.pkl"
)

print("Model Saved")
print("================================")
print("MODEL EVALUATION REPORT")
print("================================")

print("Accuracy :",accuracy)
print("Precision :",precision)
print("Recall :",recall)
print("F1 Score :",f1)
print("ROC AUC :",roc_auc)

print("Best Parameters")
print(grid.best_params_)
