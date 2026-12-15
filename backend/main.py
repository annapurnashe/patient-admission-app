from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from database import engine, get_db
import models
import schemas

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Patient Admission Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Patient Admission API running"}


@app.get("/api/options")
def get_options():
    return {
        "genders": schemas.GENDERS,
        "wards": schemas.WARDS,
        "departments": schemas.DEPARTMENTS,
        "doctors": schemas.DOCTORS,
    }


@app.get("/api/patients", response_model=List[schemas.PatientOut])
def list_patients(
    ward: str | None = None,
    department: str | None = None,
    doctor: str | None = None,
    search: str | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(models.Patient)
    if ward:
        query = query.filter(models.Patient.ward == ward)
    if department:
        query = query.filter(models.Patient.department == department)
    if doctor:
        query = query.filter(models.Patient.doctor == doctor)
    if search:
        query = query.filter(models.Patient.name.ilike(f"%{search}%"))
    return query.all()


@app.post("/api/patients", response_model=schemas.PatientOut, status_code=201)
def create_patient(patient: schemas.PatientCreate, db: Session = Depends(get_db)):
    new_patient = models.Patient(**patient.model_dump())
    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)
    return new_patient


@app.put("/api/patients/{patient_id}", response_model=schemas.PatientOut)
def update_patient(
    patient_id: int,
    patient: schemas.PatientUpdate,
    db: Session = Depends(get_db),
):
    db_patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not db_patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    for key, value in patient.model_dump().items():
        setattr(db_patient, key, value)
    db.commit()
    db.refresh(db_patient)
    return db_patient


@app.delete("/api/patients/{patient_id}")
def delete_patient(patient_id: int, db: Session = Depends(get_db)):
    db_patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not db_patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    db.delete(db_patient)
    db.commit()
    return {"message": "Patient deleted"}


@app.patch("/api/patients/{patient_id}/discharge", response_model=schemas.PatientOut)
def discharge_patient(patient_id: int, db: Session = Depends(get_db)):
    db_patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not db_patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    db_patient.status = "Discharged"
    db.commit()
    db.refresh(db_patient)
    return db_patient