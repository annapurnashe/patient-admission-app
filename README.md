# 🏥 Patient Admission Management App


## Tech Stack
- **Frontend:** React.js (Vite)
- **Backend:** Python (FastAPI)
- **Database:** SQLite

## Features
- ✅ Add a patient
- ✅ View list of all patients
- ✅ Filter by Ward, Department, Doctor
- ✅ Search patients by name
- ✅ Edit a patient
- ✅ Delete a patient (with confirmation)
- ✅ Mark a patient as Discharged
- ✅ Responsive design (mobile, tablet, desktop)

## Validation (Frontend + Backend)
- **Name:** required, letters only
- **Age:** required, between 0 and 120
- **Gender, Ward, Department, Doctor:** required, select from list
- **Admission Date:** required, cannot be a future date

## Live Links
- **Frontend:** (deployment नंतर टाक)
- **Backend API:** (deployment नंतर टाक)
- **API Docs:** (deployment नंतर टाक)

## How to Run Locally

### Backend
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
