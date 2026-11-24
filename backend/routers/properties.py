from fastapi import APIRouter, HTTPException, Query, Depends
from schemas.property import AddPropertie
from database import properties_collection, enquiry_collection
from bson import ObjectId
from bson.errors import InvalidId
from routers.auth import get_current_user
from schemas.enquiry import EnquiryCreate
from datetime import datetime



router = APIRouter()


@router.get("/")
def home():
    return {"message": "Hello, EmptySpace Backend!"}


@router.post("/properties")
def add_property(property: AddPropertie, current_user = Depends(get_current_user)):
    try:

        propertie_data = property.model_dump()
        
        propertie_data["ownerId"] = str(current_user["_id"])

        properties_collection.insert_one(propertie_data)
        

        return{
            "message":"Add Successfully"
        }

    except:
        raise HTTPException(status_code=500, detail="Something wrong!")


@router.get("/properties")
def get_properties(city: str | None = Query(default=None), type: str | None= Query(default=None), min_price: int | None= Query(default=None), max_price: int | None= Query(default=None), name: str | None= Query(default=None), bhk: int | None= Query(default=None), propertytype: str | None= Query(default=None) , page: int = Query(default=1), limit: int= Query(default=10), sort: str = Query(default=None) ):
    try:
    
        query= {}
        
        skip = (page - 1) * limit
        
        if city:
            query["city"] = {
                "$regex": city,
                "$options": "i"
            }
    
        if name:
            query["name"] = {
                "$regex": name,
                "$options": "i"
            }
            
        if min_price is not None or max_price is not None:
            query["price"] = {}

        if min_price is not None:
            query["price"]["$gte"] = min_price

        if max_price is not None:
            query["price"]["$lte"] = max_price
            
        if bhk is not None:
            query["bhk"] = bhk
        
        if type:
            query["type"] = {
                "$regex": type,
                "$options":"i"
            } 

        if propertytype:
            query["propertytype"] = {
                "$regex": propertytype,
                "$options": "i"
            }
                       
        
        if sort == "price_low":
            cursor = properties_collection.find(query).sort("price", 1)
            
        elif sort == "price_high":
            cursor = properties_collection.find(query).sort("price", -1)
        elif sort == "latest":
            cursor = properties_collection.find(query).sort("_id", -1)
        else:
            cursor = properties_collection.find(query)
            
        cursor = cursor.skip(skip).limit(limit)    
            
        all_properties = list(cursor)    
            
        
        for property in all_properties:
            property["_id"] = str(property["_id"])
            
        
        return all_properties
    except:
        raise HTTPException(status_code=500 , detail="Something Wrong!")


@router.get("/properties/{id}")
def get_property(id: str):
    try:
        result_property = properties_collection.find_one({"_id": ObjectId(id)})
        
        if not result_property:
            raise HTTPException(status_code=404, detail="propertie not found")
        
        result_property["_id"] = str(result_property["_id"])
        
        return result_property
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid property id")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=500, detail="Something Wrong!")


          
@router.put("/properties/{id}")
def update_property(id:str, updated_property: AddPropertie, current_user = Depends(get_current_user)):
    try:
        # find existing property
        UD_property = properties_collection.find_one({"_id": ObjectId(id)})

        if not UD_property:
            raise HTTPException(status_code=404, detail="propertie not found")

        if str(UD_property.get("ownerId")) != str(current_user["_id"]):
            raise HTTPException(status_code=403, detail="Not authorized to update this property")

        # prepare update document
        update_doc = {"$set": updated_property.model_dump()}

        result = properties_collection.update_one({"_id": ObjectId(id)}, update_doc)
        
        if result.modified_count == 0:
            return {"message": "No changes made!"}
        
        return{
            "message":"Successfully propertie updated!"
        }
    
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid property id")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=500, detail="Something Wrong!")    
    



 

@router.delete("/properties/{id}")
def delete_property(id:str, current_user = Depends(get_current_user)):
    
    try:
        
        find_property = properties_collection.find_one({"_id": ObjectId(id)})
        
        if not find_property:
            raise HTTPException(status_code=404, detail="propertie not found")        

        if str(find_property.get("ownerId")) != str(current_user["_id"]):
            raise HTTPException(status_code=403, detail="Not authorized to delete this property")
            
        result = properties_collection.delete_one({"_id": ObjectId(id)})
        
        if result.deleted_count == 0:
            return{"message":"propertie not delete!"}
            
        return{
            "message":"propertie deleted!"
        }   

    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid property id")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=500, detail="Something Wrong!")        
    
    
@router.get("/my-properies")    
def get_my_properties(current_user = Depends(get_current_user)):
    
    all_propeties = list(properties_collection.find({"ownerId": str(current_user["_id"])}))
    
    for property in all_propeties:
        property["_id"] = str(property["_id"])
    
    return all_propeties



@router.post("/enquiry/{property_id}")
def post_enquiry(property_id: str, enquiry: EnquiryCreate, current_user=Depends(get_current_user)):
    try:
        property_data = properties_collection.find_one({"_id": ObjectId(property_id)})

        if not property_data:
            raise HTTPException(status_code=404, detail="Property not found")

        enquiry_data = enquiry.model_dump()
        enquiry_data["userId"] = str(current_user["_id"])
        enquiry_data["propertyId"] = property_id
        enquiry_data["createdAt"] = datetime.utcnow()

        result = enquiry_collection.insert_one(enquiry_data)

        if not result.inserted_id:
            raise HTTPException(status_code=500, detail="Failed to submit enquiry")

        return {"message": "Enquiry submitted successfully"}

    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid property id")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=500, detail="Something Wrong!")
    
    
@router.get("/enquiry")
def get_my_enquirys(current_user=Depends(get_current_user)):
    try:
        enquiries = list(
            enquiry_collection.find({"userId": str(current_user["_id"])}).sort("createdAt", -1)
        )

        for enquiry in enquiries:
            enquiry["_id"] = str(enquiry["_id"])

        return enquiries

    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=500, detail="Something Wrong!")
    