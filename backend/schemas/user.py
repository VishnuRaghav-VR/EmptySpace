from pydantic import BaseModel, EmailStr


class UserCreat(BaseModel):
    name: str
    email: EmailStr
    phone: str
    password: str
    
    
    
class UserLogin(BaseModel):
    email:EmailStr
    password:str    



class userResponce(BaseModel):
    pass


class UserUpdate(BaseModel):
    name: str | None= None
    phone: str | None = None
