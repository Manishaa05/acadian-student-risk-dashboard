# 📊 ACADIAN  
## Smart Student Risk Prediction Dashboard

---

## 🚀 Project Overview

ACADIAN is a full-stack web application developed to monitor and analyze student performance data in order to identify students who may be at academic risk.

The system uses structured data processing, a rule-based scoring mechanism, and an optional machine learning model to generate meaningful insights. It helps educators identify potential issues early and take necessary actions to improve student outcomes.

---

## 🎯 Objectives

- Analyze student academic and engagement data  
- Identify students at different risk levels  
- Provide a centralized dashboard for monitoring  
- Support early intervention in education  

---

## 🧠 System Approach

### 🔹 Rule-Based Risk Evaluation

The application calculates risk using multiple factors:

- Overall CGPA  
- Attendance percentage  
- Internal marks  
- Assignment scores  
- Semester level  
- Student engagement  

Each parameter contributes to a weighted score, which determines the final risk level.

---

### 🔹 Machine Learning Model (Optional)

A machine learning model is used to enhance prediction:

- Algorithm: Random Forest Classifier  
- Features:
  - CGPA  
  - Attendance  
  - Engagement score  

Files used:
- train.py → model training  
- predict.py → prediction logic  
- dropout_model.pkl → trained model  

---

## 🏗️ Technology Stack

### Frontend
- React.js  
- Tailwind CSS  
- React Router  
- Framer Motion  

### Backend
- Flask  
- Flask-CORS  
- Pandas  
- NumPy  

### Machine Learning
- Scikit-learn  
- Joblib  

### Data Storage
- Excel dataset (FSH_student_database.xlsx)  
- SQLAlchemy models (for future use)  

---

## 📂 Project Structure

acadian/
│
├── backend/
│   ├── app.py
│   ├── models.py
│   ├── predict.py
│   ├── train.py
│   ├── dropout_model.pkl
│   ├── requirements.txt
│   └── data/
│       └── FSH_student_database.xlsx
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   │   ├── index.html
│   │   └── acadian-logo.png
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── StudentDetail.jsx
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── index.css
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── .gitignore
└── README.md

---

## ⚙️ Installation & Setup

### 🔹 Backend Setup

cd backend  
pip install -r requirements.txt  
python app.py  

Backend runs at:  
http://127.0.0.1:5000

---

### 🔹 Frontend Setup

cd frontend  
npm install  
npm start  

Frontend runs at:  
http://localhost:3000

---

## 🔗 API Endpoints

- GET /api/students → Get all students  
- GET /api/student/<student_id> → Get student details  

---

## 📊 Risk Classification

- Low: < 0.30  
- Medium: 0.30 – 0.50  
- High: 0.50 – 0.75  
- Critical: > 0.75  

---

## 🔐 Demo Login

Email:  
mb5098@srmist.trichy.edu.in  
sb5019@srmist.trichy.edu.in  

Password:  
srmist@2026  

---

## 🔮 Future Improvements

- Database integration (MySQL/PostgreSQL)  
- Advanced analytics dashboard  
- Role-based authentication  
- Automated alerts for high-risk students  
- Mobile responsive design  

---

## 💡 Summary

ACADIAN is a data-driven system that helps identify students at academic risk using analytical and predictive techniques. It supports better decision-making and improves student success through early intervention.

---

## 👩‍💻 Developer

Manishaa B  
BCA Data Science Student