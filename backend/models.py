# acadian/backend/models.py
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class Student(db.Model):
    __tablename__ = "students"
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.String(50), unique=True, nullable=False)
    student_name = db.Column(db.String(100), nullable=False)
    department = db.Column(db.String(50))
    program_type = db.Column(db.String(20))
    batch = db.Column(db.String(15))
    batch_label = db.Column(db.String(20))
    current_year = db.Column(db.Integer)
    current_semester = db.Column(db.Integer)
    contact_number = db.Column(db.String(15))
    official_email = db.Column(db.String(100))
    overall_cgpa = db.Column(db.Float)

    def to_dict(self):
        return {
            "id": self.id,
            "student_id": self.student_id,
            "student_name": self.student_name,
            "department": self.department,
            "program_type": self.program_type,
            "batch": self.batch,
            "batch_label": self.batch_label,
            "current_year": self.current_year,
            "current_semester": self.current_semester,
            "contact_number": self.contact_number,
            "official_email": self.official_email,
            "overall_cgpa": self.overall_cgpa,
        }


class Attendance(db.Model):
    __tablename__ = "attendance"
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.String(50), nullable=False)
    student_name = db.Column(db.String(100))
    department = db.Column(db.String(50))
    batch = db.Column(db.String(15))
    batch_label = db.Column(db.String(20))
    current_year = db.Column(db.Integer)
    semester = db.Column(db.Integer)
    total_classes = db.Column(db.Integer)
    attended = db.Column(db.Integer)
    attendance_percent = db.Column(db.Float)
    status = db.Column(db.String(20))


class Assignment(db.Model):
    __tablename__ = "assignments"
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.String(50), nullable=False)
    student_name = db.Column(db.String(100))
    department = db.Column(db.String(50))
    course_code = db.Column(db.String(20))
    course_name = db.Column(db.String(100))
    batch = db.Column(db.String(15))
    batch_label = db.Column(db.String(20))
    semester = db.Column(db.Integer)
    assign_1 = db.Column(db.Float)
    assign_2 = db.Column(db.Float)
    assign_3 = db.Column(db.Float)
    assign_4 = db.Column(db.Float)
    total_assignment_10 = db.Column(db.Float)
    submission_status = db.Column(db.String(20))


class InternalMark(db.Model):
    __tablename__ = "internal_marks"
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.String(50), nullable=False)
    student_name = db.Column(db.String(100))
    department = db.Column(db.String(50))
    course_code = db.Column(db.String(20))
    course_name = db.Column(db.String(100))
    batch = db.Column(db.String(15))
    batch_label = db.Column(db.String(20))
    semester = db.Column(db.Integer)
    cla1_50 = db.Column(db.Float)
    cla1_10 = db.Column(db.Float)
    cla2_50 = db.Column(db.Float)
    cla2_10 = db.Column(db.Float)
    cla3_100 = db.Column(db.Float)
    cla3_20 = db.Column(db.Float)
    cla4_30 = db.Column(db.Float)
    cla4_10 = db.Column(db.Float)
    internal_theory_50 = db.Column(db.Float)


class Engagement(db.Model):
    __tablename__ = "engagement"
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.String(50), nullable=False)
    student_name = db.Column(db.String(100))
    department = db.Column(db.String(50))
    batch = db.Column(db.String(15))
    batch_label = db.Column(db.String(20))
    semester = db.Column(db.Integer)
    events_participated = db.Column(db.Integer)
    seminars_workshops = db.Column(db.Integer)
    clubs = db.Column(db.Integer)
    sports = db.Column(db.Integer)
    hackathons_projects = db.Column(db.Integer)
    engagement_level = db.Column(db.String(20))


class SemesterResult(db.Model):
    __tablename__ = "semester_results"
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.String(50), unique=True, nullable=False)
    student_name = db.Column(db.String(100))
    department = db.Column(db.String(50))
    batch = db.Column(db.String(15))
    batch_label = db.Column(db.String(20))
    current_semester = db.Column(db.Integer)
    sem1 = db.Column(db.Float)
    sem2 = db.Column(db.Float)
    sem3 = db.Column(db.Float)
    sem4 = db.Column(db.Float)
    sem5 = db.Column(db.Float)
    sem6 = db.Column(db.Float)
    overall_cgpa = db.Column(db.Float)