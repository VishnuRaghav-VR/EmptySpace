from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.properties import router as property_router
from routers.auth import router as user_router
from routers.wishlist import router as wishlist_router



app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(property_router)
app.include_router(user_router)
app.include_router(wishlist_router)


