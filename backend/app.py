from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np


app = Flask(__name__)
CORS(app)


def load_student_data():
    path = "data/FSH_student_database.xlsx"

    try:
        print("🔄 Loading FSH_student_database.xlsx sheets...")

        # 1. student_basic
        df_basic = pd.read_excel(path, sheet_name="student_basic")
        df_basic = df_basic[
            [
                "student_id", "student_name", "department", "program_type",
                "batch", "batch_label", "current_year",
                "contact_number", "official_email"
            ]
        ]
        df_basic["student_id"] = df_basic["student_id"].astype(str).str.strip()
        df_basic["current_year"] = df_basic["current_year"].astype(str).str.strip()
        df_basic["official_email"] = (
            df_basic["official_email"]
            .astype(str)
            .str.extract(r"(\S+@srmist\.edu\.in)")
        )

        # 2. semester_results
        df_res = pd.read_excel(path, sheet_name="semester_results")
        print("Columns in semester_results:", df_res.columns.tolist())

        df_res = df_res[["student_id", "current_semester", "overall_cgpa"]]
        df_res["student_id"] = df_res["student_id"].astype(str).str.strip()

        df = df_basic.merge(df_res, on="student_id", how="left")

        # 3. attendance
        df_att = pd.read_excel(path, sheet_name="attendance")
        df_att = df_att.rename(columns={"attendance_%": "attendance_percent"})
        df_att = df_att[["student_id", "attendance_percent", "status", "total_classes", "attended"]]
        df_att["student_id"] = df_att["student_id"].astype(str).str.strip()

        # 4. engagement
        df_eng = pd.read_excel(path, sheet_name="engagement")
        df_eng = df_eng[
            [
                "student_id", "events_participated", "seminars_workshops",
                "clubs", "sports", "hackathons_projects", "engagement_level"
            ]
        ]
        df_eng["student_id"] = df_eng["student_id"].astype(str).str.strip()

        # Join everything
        df = df.merge(df_att, on="student_id", how="left")
        df = df.merge(df_eng, on="student_id", how="left")

        assert "current_semester" in df.columns, "current_semester missing after merges!"

        # 5. assignments and internal_scores
        df_subjects_raw = pd.read_excel(path, sheet_name="assignments and internal_scores")
        df_subjects_raw["student_id"] = df_subjects_raw["student_id"].astype(str).str.strip()

        # Compute averages
        avg_internals = []
        avg_assignments = []
        for student_id in df["student_id"]:
            student_data = df_subjects_raw[df_subjects_raw["student_id"] == student_id]
            if not student_data.empty:
                internal_cols = [col for col in student_data.columns if "Internal" in col]
                assignment_cols = [col for col in student_data.columns if "Assignment" in col]

                avg_internal = (
                    student_data[internal_cols].mean().mean() if internal_cols else 35.0
                )
                avg_assignment = (
                    student_data[assignment_cols].mean().mean() if assignment_cols else 7.0
                )
            else:
                avg_internal = 35.0
                avg_assignment = 7.0

            avg_internals.append(avg_internal)
            avg_assignments.append(avg_assignment)

        df["avg_internal_score"] = avg_internals
        df["avg_assignment_score"] = avg_assignments

        # ✅ After all merges, deduplicate and limit to 20 students

        # 1. Drop duplicate rows by student_id (still a column)
        df = df.drop_duplicates(subset=["student_id"], keep="first")

        # 2. Your 20 allowed IDs
        allowed_ids = {
            "RA2031242050001",
            "RA2031242050002",
            "RA2031242050003",
            "RA2031242050004",
            "RA2331242050003",
            "RA2331242050004",
            "RA2331242050005",
            "RA2331242050006",
            "RA2131242050005",
            "RA2131242050006",
            "RA2131242050007",
            "RA2131242050008",
            "RA2231242050001",
            "RA2231242050002",
            "RA2231242050003",
            "RA2231242050004",
            "RA2341242050009",
            "RA2341242050010",
            "RA2341242050011",
            "RA2341242050012",
        }

        # 3. Filter only these IDs (still on column, before set_index)
        df = df[df["student_id"].isin(allowed_ids)]

        if df.empty:
            print("❌ No rows remain after filtering to allowed_ids; check ID spelling / case")
            return None, None

        # 6. Clean types and convert Roman current_semester
        df["overall_cgpa"] = pd.to_numeric(df["overall_cgpa"], errors="coerce").fillna(0.0)

        def roman_to_int(roman):
            roman_map = {"I": 1, "II": 2, "III": 3, "IV": 4, "V": 5, "VI": 6, "VII": 7, "VIII": 8}
            return roman_map.get(str(roman).strip().upper(), 0)

        df["current_semester"] = df["current_semester"].apply(roman_to_int)
        df["attendance_percent"] = pd.to_numeric(
            df["attendance_percent"], errors="coerce"
        ).fillna(80.0)
        df["avg_internal_score"] = pd.to_numeric(
            df["avg_internal_score"], errors="coerce"
        ).fillna(35.0)
        df["avg_assignment_score"] = pd.to_numeric(
            df["avg_assignment_score"], errors="coerce"
        ).fillna(7.0)

        for col in ["events_participated", "seminars_workshops", "clubs", "sports", "hackathons_projects"]:
            if col in df.columns:
                df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0).astype(int)

        # 7. Now set_index
        df = df.set_index("student_id")
        print(f"✅ Loaded {len(df)} students with 7-subject averages")

        return df, df_subjects_raw

    except Exception as e:
        print(f"❌ Error loading Excel: {e}")
        return None, None


students_df, subjects_df = load_student_data()


def calculate_risk_score(row):
    cgpa = float(row["overall_cgpa"])
    semester = int(row["current_semester"])
    att = float(row["attendance_percent"])
    internals = float(row["avg_internal_score"])
    assignments = float(row["avg_assignment_score"])  # 🔥 Assignment score

    events = int(row.get("events_participated", 0))
    clubs = int(row.get("clubs", 0))
    projects = int(row.get("hackathons_projects", 0))

    score = 0.0

    # 1. CGPA Risk (30%)
    if cgpa < 5.0:
        score += 0.35
    elif cgpa < 6.5:
        score += 0.20

    # 2. Attendance Risk (25%)
    if att < 75:
        score += 0.25
    elif att < 85:
        score += 0.10

    # 3. Assignment Risk (15%)
    if assignments < 5.0:
        score += 0.15
    elif assignments < 7.0:
        score += 0.08

    # 4. Internal Marks Risk (20%)
    if internals < 25:
        score += 0.20
    elif internals < 35:
        score += 0.10

    # 5. Semester Risk (10%)
    if semester >= 5 and cgpa < 7.5:
        score += 0.10
    elif semester >= 3 and cgpa < 6.5:
        score += 0.05

    # 6. Engagement Risk (10%)
    total_eng = events + clubs + projects
    if total_eng < 2:
        score += 0.10
    elif total_eng < 4:
        score += 0.05

    return min(score, 1.0)


def get_risk_level(score):
    if score < 0.3:
        return "Low"
    elif score < 0.5:
        return "Medium"
    elif score < 0.80:
        return "High"
    else:
        return "Critical"   # ✅ ADDED


def parse_subjects_for_student(student_id, df_subjects):
    """Parse all 7 subjects from the wide format"""
    student_data = df_subjects[df_subjects["student_id"] == student_id]
    subjects = []

    if student_data.empty:
        return subjects

    row = student_data.iloc[0]

    # Define subject patterns: Sub1_Name, Sub1_Code, Sub1_Assignment, Sub1_Internal
    for i in range(1, 8):  # 7 subjects
        sub_name = row.get(f"Sub{i}_Name")
        sub_code = row.get(f"Sub{i}_Code")
        sub_assign = row.get(f"Sub{i}_Assignment")
        sub_internal = row.get(f"Sub{i}_Internal")

        if pd.notna(sub_name) and str(sub_name).strip():
            subjects.append(
                {
                    "subject_num": i,
                    "subject_name": str(sub_name),
                    "course_code": str(sub_code) if pd.notna(sub_code) else "N/A",
                    "assignment_score": float(sub_assign) if pd.notna(sub_assign) else 0.0,
                    "internal_score": float(sub_internal) if pd.notna(sub_internal) else 0.0,
                    "total_score": (
                        float(sub_assign) if pd.notna(sub_assign) else 0
                    )
                    + (float(sub_internal) if pd.notna(sub_internal) else 0),
                }
            )

    return subjects


@app.route("/api/students")
def get_students():
    if students_df is None or students_df.empty:
        return jsonify({"error": "Student database not loaded"}), 500

    result = []
    for student_id, row in students_df.iterrows():
        score = calculate_risk_score(row)
        level = get_risk_level(score)

        result.append(
            {
                "student_id": student_id,
                "student_name": str(row["student_name"]),
                "department": str(row["department"]),
                "batch_label": str(row["batch_label"]),
                "current_year": str(row["current_year"]),
                "current_semester": int(row["current_semester"]),
                "overall_cgpa": float(row["overall_cgpa"]),
                "email": str(row.get("official_email", "N/A")),
                "contact": str(row.get("contact_number", "N/A")),
                "attendance_percent": float(row["attendance_percent"]),
                "avg_internal_score": float(row["avg_internal_score"]),
                "avg_assignment_score": float(row["avg_assignment_score"]),
                "attendance_status": str(row.get("status", "Good")),
                "engagement_level": str(row.get("engagement_level", "Medium")),
                "dropout_risk": level,
                "risk_score": round(score, 3),
            }
        )

    return jsonify(result)


@app.route("/api/student/<student_id>")
def get_student_detail(student_id):
    if students_df is None:
        return jsonify({"success": False, "error": "Database not loaded"}), 500

    student_id = str(student_id).strip()
    if student_id not in students_df.index:
        return jsonify({"success": False, "error": "Student not found"}), 404

    row = students_df.loc[student_id]
    score = calculate_risk_score(row)
    level = get_risk_level(score)

    # Parse 7 subjects
    subjects = parse_subjects_for_student(student_id, subjects_df)

    # Attendance details
    att_detail = {
        "total_classes": int(row.get("total_classes", 0)),
        "attended": int(row.get("attended", 0)),
        "attendance_percent": float(row["attendance_percent"]),
        "status": str(row.get("status", "Good")),
    }

    # Engagement details
    eng_detail = {
        "events_participated": int(row.get("events_participated", 0)),
        "seminars_workshops": int(row.get("seminars_workshops", 0)),
        "clubs": int(row.get("clubs", 0)),
        "sports": int(row.get("sports", 0)),
        "hackathons_projects": int(row.get("hackathons_projects", 0)),
        "engagement_level": str(row.get("engagement_level", "Medium")),
    }

    student = {
        "student_id": student_id,
        "student_name": str(row["student_name"]),
        "department": str(row["department"]),
        "program_type": str(row.get("program_type", "UG")),
        "batch": str(row.get("batch", "")),
        "batch_label": str(row["batch_label"]),
        "current_year": str(row["current_year"]),
        "current_semester": int(row["current_semester"]),
        "overall_cgpa": float(row["overall_cgpa"]),
        "contact_number": str(row.get("contact_number", "N/A")),
        "official_email": str(row.get("official_email", "N/A")),
        "dropout_risk": {"risk_level": level, "risk_score": round(score, 3)},
        "attendance": [att_detail],
        "engagement": [eng_detail],
        "subjects": subjects,
        "summary_scores": {
            "avg_internal_score": float(row["avg_internal_score"]),
            "avg_assignment_score": float(row["avg_assignment_score"]),
        },
    }

    return jsonify({"success": True, "student": student})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)