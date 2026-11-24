from pydantic import BaseModel



class AddPropertie(BaseModel):
    title: str
    description:str
    type:str
    propertytype: str
    price: int
    
    state:str
    city:str | None = None
    area:str
    address:str
    
    bhk:int | None = None
    bathroom:int | None = None
    balconies:int | None = None
    parking: int | None = None
    
    carpetArea:int
    builtUpArea:int | None = None
    
    floor: int | None = None
    totalFloors: int | None = None
    
    furnished: str
    
    amenities:list[str]
    
    images: list[str]
    
    
    available: bool = True
    
    
