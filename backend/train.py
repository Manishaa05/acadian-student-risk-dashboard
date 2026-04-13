# acadian/backend/train.py
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
import joblib


def load_features_from_excel():
    path = "data/FSH_student_database.xlsx"
    sheets = pd.read_excel(path, sheet_name=None)

    basic = sheets["student_basic"]
    attendance = sheets["attendance"]
    results = sheets["semester_results"]
    engagements = sheets["engagement"]

    df = basic.merge(
        attendance[["student_id", "attendance_%"]],
        on="student_id",
        how="left"
    ).merge(
        results[["student_id", "overall_cgpa"]],
        on="student_id",
        how="left"
    ).merge(
        engagements[["student_id", "engagement_level"]],
        on="student_id",
        how="left"
    )

    df = df.fillna(0)

    df["engagement_score"] = df["engagement_level"].map({
        "Very High": 3,
        "High": 2,
        "Medium": 1,
        "Low": 0
    }).fillna(1)

    X = df[["overall_cgpa", "attendance_%", "engagement_score"]]
    # Demo: low CGPA + low attendance = likely to drop
    y = (X["overall_cgpa"] < 6.5) & (X["attendance_%"] < 75)
    y = y.astype(int)

    return X, y


def train_model():
    X, y = load_features_from_excel()
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.3, random_state=42
    )

    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    joblib.dump(model, "dropout_model.pkl")
    print("Model saved as dropout_model.pkl")


if __name__ == "__main__":
    train_model()