from pydantic import BaseModel, EmailStr

class EnquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    message: str