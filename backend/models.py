from sqlalchemy import Column, Integer, String
from database import Base

class Contact(Base):
    __tablename__ = "contacts"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    message = Column(String, nullable=False)

class Enquiry(Base):
    __tablename__ = "enquiries"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    message = Column(String, nullable=False)

class Registration(Base):
    __tablename__ = "registrations"
    id = Column(Integer, primary_key=True, index=True)
    firstName = Column(String, nullable=False)
    lastName = Column(String, nullable=False)
    fatherName = Column(String)
    nationality = Column(String)
    gender = Column(String)
    workingStatus = Column(String)
    mailingAddress = Column(String)
    emailId = Column(String, nullable=False)
    altEmail = Column(String)
    mobileNo = Column(String, nullable=False)
    homePhNo = Column(String)
    qualification = Column(String, nullable=False)
    college = Column(String, nullable=False)
    year = Column(String, nullable=False)
    grade = Column(String)
