from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Honique Farms API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class CartItem(BaseModel):
    product_id: str
    name: str
    weight: str
    price: float
    quantity: int = 1
    image: Optional[str] = None


class CartUpsertRequest(BaseModel):
    session_id: str
    items: List[CartItem]


class CartRecord(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    items: List[CartItem] = []
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class NewsletterSignup(BaseModel):
    email: EmailStr


class NewsletterRecord(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    message: str


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Honique Farms API is live"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check.get('timestamp'), str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


# ---------- Products ----------
PRODUCTS = [
    {
        "id": "wildflower-raw",
        "name": "Wildflower Raw Honey",
        "weight": "500g",
        "price": 24.00,
        "tagline": "MILD · FLORAL · EVERYDAY",
        "description": "Unfiltered raw honey drawn from open wildflower meadows. Light, smooth and quietly floral — a warm daily ritual.",
        "image": "https://images.pexels.com/photos/18581552/pexels-photo-18581552.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=900",
    },
    {
        "id": "forest-reserve",
        "name": "Forest Honey",
        "weight": "500g",
        "price": 34.00,
        "tagline": "RICH · ROBUST · DISTINCT",
        "description": "A deep amber honey gathered from wild forest blooms. Full-bodied, minerally, unmistakably its own.",
        "image": "https://images.pexels.com/photos/35310735/pexels-photo-35310735.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=900",
    },
]


@api_router.get("/products")
async def get_products():
    return {"products": PRODUCTS}


# ---------- Cart ----------
@api_router.post("/cart")
async def upsert_cart(payload: CartUpsertRequest):
    record = CartRecord(session_id=payload.session_id, items=payload.items)
    doc = record.model_dump()
    doc['updated_at'] = doc['updated_at'].isoformat()
    doc['items'] = [item.model_dump() if hasattr(item, 'model_dump') else item for item in doc['items']]
    await db.carts.update_one(
        {"session_id": payload.session_id},
        {"$set": doc},
        upsert=True,
    )
    return {"ok": True, "session_id": payload.session_id, "count": sum(i.quantity for i in payload.items)}


@api_router.get("/cart/{session_id}")
async def get_cart(session_id: str):
    doc = await db.carts.find_one({"session_id": session_id}, {"_id": 0})
    if not doc:
        return {"session_id": session_id, "items": []}
    return doc


# ---------- Newsletter ----------
@api_router.post("/newsletter")
async def newsletter_signup(payload: NewsletterSignup):
    existing = await db.newsletter.find_one({"email": payload.email})
    if existing:
        return {"ok": True, "already_subscribed": True}
    record = NewsletterRecord(email=payload.email)
    doc = record.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.newsletter.insert_one(doc)
    return {"ok": True, "already_subscribed": False}


# ---------- Contact ----------
@api_router.post("/contact")
async def contact(payload: ContactMessage):
    doc = payload.model_dump()
    doc['id'] = str(uuid.uuid4())
    doc['created_at'] = datetime.now(timezone.utc).isoformat()
    await db.contact_messages.insert_one(doc)
    return {"ok": True}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
