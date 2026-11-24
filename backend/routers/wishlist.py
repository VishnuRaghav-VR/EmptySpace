from fastapi import APIRouter, Depends
from routers.auth import get_current_user
from database import properties_collection, users_collection
from bson import ObjectId


router = APIRouter()


@router.get("/wishlist")
def get_wishlist(user = Depends(get_current_user)):
    try:
        
        wishlist = users_collection.find_one({"_id": ObjectId(user["_id"])}, {"wishlist": 1})
        
        if not wishlist or "wishlist" not in wishlist:
            return {"message": "Wishlist is empty"}
        
        wishlist_properties = []
        for property_id in wishlist["wishlist"]:
            property = properties_collection.find_one({"_id": ObjectId(property_id)})
            if property:
                property["_id"] = str(property["_id"])  # Convert ObjectId to string for JSON serialization
                
                wishlist_properties.append(property)
        
        return {"wishlist": wishlist_properties}
    
    except Exception as e:
        return {"message": "An error occurred", "error": str(e)}    
    
   
@router.post("/wishlist/{property_id}") 
def add_to_wishlist(property_id: str, user = Depends(get_current_user)):
    try:
        property = properties_collection.find_one({"_id": ObjectId(property_id)})
        
        if not property:
            return {"message": "Property not found"}
        
        users_collection.update_one(
            {"_id": ObjectId(user["_id"])},
            {"$addToSet": {"wishlist": property_id}}
        )
        
        return {"message": "Property added to wishlist"}
    except Exception as e:
        return {"message": "An error occurred", "error": str(e)}   
    
    
    
@router.delete("/wishlist/{property_id}")
def remove_from_wishlist(property_id: str, user = Depends(get_current_user)):
    try:
        property = properties_collection.find_one({"_id": ObjectId(property_id)})
        
        if not property:
            return {"message": "Property not found"}
        
        users_collection.update_one(
            {"_id": ObjectId(user["_id"])},
            {"$pull": {"wishlist": property_id}}
        )
        
        return {"message": "Property removed from wishlist"}
    except Exception as e:
        return {"message": "An error occurred", "error": str(e)}    