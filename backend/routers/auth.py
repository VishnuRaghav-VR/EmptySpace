from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from bson import ObjectId
from utils.jwt import verify_access_token
from schemas.user import UserCreat, UserLogin, UserUpdate
from database import users_collection
from utils.password import hash_password, verify_password
from utils.jwt import create_access_token




oauth2_scheme= OAuth2PasswordBearer(tokenUrl="login")
router = APIRouter()


def get_current_user(token:str = Depends(oauth2_scheme)):
    user_id = verify_access_token(token)
    
    current_user = users_collection.find_one({
        "_id": ObjectId(user_id)
    })

    if not current_user:
        raise HTTPException(
            status_code=404,
            detail="User not Found"
        )

    return current_user


@router.post("/signup")
def signup(user: UserCreat):
    
    existing_email = users_collection.find_one({"email": user.email})
    
    if existing_email:
        raise HTTPException(status_code=409, detail="Email already exists")
    
    existing_phone = users_collection.find_one({"phone": user.phone})
    if existing_phone:
        raise HTTPException(status_code=409, detail="Phone already exists")
    
    user_data = user.model_dump()

    user_data["password"] = hash_password(user.password)
    user_data["wishlist"] = []

    
    users_collection.insert_one(user_data)
    
    return {
    "message": "User registered successfully"
    }
    
 
@router.post("/login")
def login(user: OAuth2PasswordRequestForm = Depends()):
    db_user = users_collection.find_one({"email": user.username})

    if not db_user or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid Email or Password")

    access_token = create_access_token({"user_id": str(db_user["_id"])})

    return {
        "access_token": access_token,
        "token_type": "bearer",
    }


@router.get("/me")
def get_me(current_user = Depends(get_current_user)):
    current_user["_id"] = str(current_user["_id"])
    current_user["password"] = "*******"
    return current_user
    
    
    
@router.put("/me")
def update_me(user: UserUpdate, current_user = Depends(get_current_user)):
    try:
            
        update_data = {}
        
        if user.name:
            update_data["name"] = user.name    
        
        if user.phone:
            update_data["phone"] = user.phone
            
        users_collection.update_one({"_id": current_user["_id"]}, {"$set": update_data})
        
        return{
            "message": "Profile Updated successfully"
        }        
    
    except:
        raise HTTPException(status_code=500, detail="Something wrong!")    
    
    
    
