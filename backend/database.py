from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv(".env")

DATABASE_URL = os.getenv("MONGODB_URL")
DATABASE_NAME = os.getenv("DATABASE_NAME")

client = MongoClient(DATABASE_URL)
db = client[DATABASE_NAME]

properties_collection = db["properties"]

users_collection = db["users"]

enquiry_collection = db["enquirys"]