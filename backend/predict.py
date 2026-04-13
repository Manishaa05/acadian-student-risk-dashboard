# acadian/backend/predict.py
import joblib
import numpy as np

model = joblib.load("dropout_model.pkl")


def predict_risk(cgpa: float, attendance: float, engagement_score: float):
    X = np.array([[cgpa, attendance, engagement_score]])
    proba = model.predict_proba(X)[0]
    risk_score = float(proba[1])
    if risk_score < 0.2:
        level = "Low"
    elif risk_score < 0.5:
        level = "Medium"
    elif risk_score < 0.8:
        level = "High"
    else:
        level = "Critical"
    return {"risk_score": risk_score, "risk_level": level}