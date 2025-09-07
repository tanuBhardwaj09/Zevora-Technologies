from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine, SessionLocal
from models import Contact, Enquiry, Registration
from schemas import ContactCreate, EnquiryCreate, RegistrationCreate
import uvicorn
# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Allow frontend (⚠️ in production, restrict to your domain instead of "*")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency: DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ---------------- CONTACT ----------------
@app.post("/api/contact")
def create_contact(contact: ContactCreate, db: Session = Depends(get_db)):
    new_contact = Contact(**contact.dict())
    db.add(new_contact)
    db.commit()
    db.refresh(new_contact)
    return {"id": new_contact.id, "message": "Contact saved"}

@app.get("/api/contacts")
def get_contacts(db: Session = Depends(get_db)):
    return db.query(Contact).all()

# ---------------- ENQUIRY ----------------
@app.post("/api/enquiries")
def create_enquiry(enquiry: EnquiryCreate, db: Session = Depends(get_db)):
    new_enquiry = Enquiry(**enquiry.dict())
    db.add(new_enquiry)
    db.commit()
    db.refresh(new_enquiry)
    return {"id": new_enquiry.id, "message": "Enquiry saved"}

@app.get("/api/enquiries")
def get_enquiries(db: Session = Depends(get_db)):
    return db.query(Enquiry).all()

# ---------------- REGISTRATION ----------------
@app.post("/api/register")
def create_registration(reg: RegistrationCreate, db: Session = Depends(get_db)):
    new_reg = Registration(**reg.dict())
    db.add(new_reg)
    db.commit()
    db.refresh(new_reg)
    return {"id": new_reg.id, "message": "Registration successful"}

@app.get("/api/registrations")
def get_registrations(db: Session = Depends(get_db)):
    return db.query(Registration).all()

if __name__ == "__main__":
    # import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
