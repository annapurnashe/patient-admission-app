from pydantic import BaseModel, field_validator
from datetime import date
from typing import Literal


GENDERS = ["Male", "Female", "Other"]
WARDS = ["General", "ICU", "Private", "Maternity", "Pediatric"]
DEPARTMENTS = ["Cardiology", "Orthopedics", "Neurology", "General Medicine", "Pediatrics"]
DOCTORS = ["Dr. Sharma", "Dr. Patil", "Dr. Khan", "Dr. Deshmukh", "Dr. Iyer"]


class PatientBase(BaseModel):
    name: str
    age: int
    gender: str
    ward: str
    department: str
    doctor: str
    admission_date: date
    status: Literal["Admitted", "Discharged"] = "Admitted"

    @field_validator("name")
    @classmethod
    def validate_name(cls, v):
        v = v.strip()
        if not v:
            raise ValueError("Name is required")
        if not v.replace(" ", "").isalpha():
            raise ValueError("Name must contain letters only")
        return v

    @field_validator("age")
    @classmethod
    def validate_age(cls, v):
        if v < 0 or v > 120:
            raise ValueError("Age must be between 0 and 120")
        return v

    @field_validator("gender")
    @classmethod
    def validate_gender(cls, v):
        if v not in GENDERS:
            raise ValueError(f"Gender must be one of: {', '.join(GENDERS)}")
        return v

    @field_validator("ward")
    @classmethod
    def validate_ward(cls, v):
        if v not in WARDS:
            raise ValueError(f"Ward must be one of: {', '.join(WARDS)}")
        return v

    @field_validator("department")
    @classmethod
    def validate_department(cls, v):
        if v not in DEPARTMENTS:
            raise ValueError(f"Department must be one of: {', '.join(DEPARTMENTS)}")
        return v

    @field_validator("doctor")
    @classmethod
    def validate_doctor(cls, v):
        if v not in DOCTORS:
            raise ValueError(f"Doctor must be one of: {', '.join(DOCTORS)}")
        return v

    @field_validator("admission_date")
    @classmethod
    def validate_admission_date(cls, v):
        if v > date.today():
            raise ValueError("Admission date cannot be in the future")
        return v


class PatientCreate(PatientBase):
    pass


class PatientUpdate(PatientBase):
    pass


class PatientOut(PatientBase):
    id: int

    class Config:
        from_attributes = True