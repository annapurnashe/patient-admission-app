# 🏥 Patient Admission Management App


## 📋 Project Overview
A web application where hospital staff can manage admitted patients. Built with React.js frontend, Python FastAPI backend, and SQLite database.

## 🛠️ Tech Stack
- **Frontend:** React.js (Vite) + Axios
- **Backend:** Python (FastAPI) — *Node.js नाही, task requirement नुसार*
- **Database:** SQLite (data persists after server restart)

## ✨ Features
- ✅ Add a patient
- ✅ View list of all patients
- ✅ Filter by Ward, Department, Doctor
- ✅ Search patients by name
- ✅ Edit a patient
- ✅ Delete a patient (with confirmation)
- ✅ Mark a patient as Discharged
- ✅ Clean & responsive design (mobile, tablet, desktop)

## 🔒 Validation (Frontend + Backend दोन्हीकडे)
| Field | Rule |
|-------|------|
| **Name** | Required, letters only |
| **Age** | Required, between 0 and 120 |
| **Gender, Ward, Department, Doctor** | Required, select from list |
| **Admission Date** | Required, cannot be a future date |

Backend मध्ये **Pydantic validators** वापरले आहेत जे चुकीचा data आल्यास clear error message देतात.

## 🌐 Live Links
- **Frontend (Vercel):** https://patient-admission-app-wheat.vercel.app
- **Backend API (Render):** https://patient-admission-app-kuji.onrender.com
- **API Docs (Swagger):** https://patient-admission-app-kuji.onrender.com/docs

> ⚠️ Note: Render free plan inactivity नंतर sleep होतो. पहिल्यांदा उघडताना 30-50 सेकंद लागू शकतात.

## 📂 Project Structure
