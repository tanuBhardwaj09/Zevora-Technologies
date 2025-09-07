from pydantic import BaseModel, EmailStr

# Contact
class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    message: str

# Enquiry
class EnquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    message: str

# Registration
class RegistrationCreate(BaseModel):
    firstName: str
    lastName: str
    fatherName: str | None = None
    nationality: str | None = None
    gender: str | None = None
    workingStatus: str | None = None
    mailingAddress: str | None = None
    emailId: EmailStr
    altEmail: str | None = None
    mobileNo: str
    homePhNo: str | None = None
    qualification: str
    college: str
    year: str
    grade: str | None = None
