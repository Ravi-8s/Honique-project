from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

import os
import re
import uuid
import logging
import bcrypt
import jwt
from datetime import datetime, timezone, timedelta
from typing import Optional, List, Annotated

from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, BeforeValidator, ConfigDict
from bson import ObjectId


# ---------- MongoDB ---------- #
MONGO_URL = os.environ["MONGO_URL"]
DB_NAME = os.environ["DB_NAME"]
client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

JWT_ALGORITHM = "HS256"
FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://localhost:3000")


# ---------- Helpers ---------- #
def _obj_to_str(v):
    if isinstance(v, ObjectId):
        return str(v)
    return v


PyObjectId = Annotated[str, BeforeValidator(_obj_to_str)]


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()


def verify_password(plain: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(plain.encode(), hashed.encode())
    except Exception:
        return False


def _jwt_secret() -> str:
    return os.environ["JWT_SECRET"]


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "type": "access",
        "exp": datetime.now(timezone.utc) + timedelta(hours=2),
    }
    return jwt.encode(payload, _jwt_secret(), algorithm=JWT_ALGORITHM)


def create_refresh_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "type": "refresh",
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
    }
    return jwt.encode(payload, _jwt_secret(), algorithm=JWT_ALGORITHM)


def _set_auth_cookies(response: Response, access: str, refresh: str) -> None:
    response.set_cookie("access_token", access, httponly=True, secure=True,
                        samesite="none", max_age=60 * 60 * 2, path="/")
    response.set_cookie("refresh_token", refresh, httponly=True, secure=True,
                        samesite="none", max_age=60 * 60 * 24 * 7, path="/")


def _user_public(u: dict) -> dict:
    return {
        "id": str(u["_id"]),
        "email": u["email"],
        "name": u.get("name", ""),
        "role": u.get("role", "customer"),
        "created_at": u.get("created_at").isoformat() if isinstance(u.get("created_at"), datetime) else u.get("created_at"),
    }


async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, _jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


# ---------- Schemas ---------- #
class RegisterIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=128)
    name: str = Field(min_length=1, max_length=80)


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class NewsletterIn(BaseModel):
    email: EmailStr


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    subject: str = Field(min_length=1, max_length=200)
    message: str = Field(min_length=1, max_length=4000)


class OrderItemIn(BaseModel):
    product_id: str
    quantity: int = Field(ge=1)


class AddressIn(BaseModel):
    full_name: str
    line1: str
    line2: Optional[str] = ""
    city: str
    state: str
    postal_code: str
    country: str
    phone: Optional[str] = ""


class OrderIn(BaseModel):
    items: List[OrderItemIn]
    address: AddressIn
    coupon: Optional[str] = None


class WishlistIn(BaseModel):
    product_id: str


class ProfileUpdateIn(BaseModel):
    name: Optional[str] = None


# ---------- App ---------- #
app = FastAPI(title="Honique Farms API")
api = APIRouter(prefix="/api")


@api.get("/")
async def root():
    return {"message": "Honique Farms API", "tagline": "Hive to Home"}


# ---------- Auth ---------- #
@api.post("/auth/register")
async def register(body: RegisterIn, response: Response):
    email = body.email.lower().strip()
    if await db.users.find_one({"email": email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    doc = {
        "email": email,
        "password_hash": hash_password(body.password),
        "name": body.name.strip(),
        "role": "customer",
        "created_at": datetime.now(timezone.utc),
    }
    res = await db.users.insert_one(doc)
    doc["_id"] = res.inserted_id
    access = create_access_token(str(res.inserted_id), email)
    refresh = create_refresh_token(str(res.inserted_id))
    _set_auth_cookies(response, access, refresh)
    return {"user": _user_public(doc), "access_token": access}


@api.post("/auth/login")
async def login(body: LoginIn, response: Response):
    email = body.email.lower().strip()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(body.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    access = create_access_token(str(user["_id"]), email)
    refresh = create_refresh_token(str(user["_id"]))
    _set_auth_cookies(response, access, refresh)
    return {"user": _user_public(user), "access_token": access}


@api.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"message": "Logged out"}


@api.get("/auth/me")
async def me(user=Depends(get_current_user)):
    return _user_public(user)


# ---------- Products ---------- #
@api.get("/products")
async def list_products(
    q: Optional[str] = None,
    category: Optional[str] = None,
    sort: Optional[str] = "featured",
):
    query: dict = {}
    if q:
        query["$or"] = [
            {"name": {"$regex": q, "$options": "i"}},
            {"description": {"$regex": q, "$options": "i"}},
        ]
    if category and category != "all":
        query["category"] = category
    cursor = db.products.find(query)
    if sort == "price-asc":
        cursor = cursor.sort("price", 1)
    elif sort == "price-desc":
        cursor = cursor.sort("price", -1)
    elif sort == "newest":
        cursor = cursor.sort("created_at", -1)
    products = await cursor.to_list(200)
    for p in products:
        p["id"] = str(p.pop("_id"))
    return products


@api.get("/products/{slug}")
async def get_product(slug: str):
    p = await db.products.find_one({"slug": slug})
    if not p:
        raise HTTPException(status_code=404, detail="Product not found")
    p["id"] = str(p.pop("_id"))
    return p


@api.get("/categories")
async def list_categories():
    cats = await db.products.distinct("category")
    return sorted(cats)


# ---------- Newsletter / Contact ---------- #
@api.post("/newsletter")
async def newsletter(body: NewsletterIn):
    email = body.email.lower().strip()
    await db.newsletter.update_one(
        {"email": email},
        {"$set": {"email": email, "subscribed_at": datetime.now(timezone.utc).isoformat()}},
        upsert=True,
    )
    return {"message": "Subscribed"}


@api.post("/contact")
async def contact(body: ContactIn):
    doc = body.model_dump()
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.contact_messages.insert_one(doc)
    return {"message": "Received"}


# ---------- Orders ---------- #
@api.post("/orders")
async def create_order(body: OrderIn, user=Depends(get_current_user)):
    items_full = []
    subtotal = 0.0
    for it in body.items:
        try:
            p = await db.products.find_one({"_id": ObjectId(it.product_id)})
        except Exception:
            p = None
        if not p:
            raise HTTPException(status_code=400, detail=f"Invalid product: {it.product_id}")
        price = float(p["price"])
        line = price * it.quantity
        subtotal += line
        items_full.append({
            "product_id": str(p["_id"]),
            "name": p["name"],
            "slug": p["slug"],
            "image": p.get("image"),
            "price": price,
            "quantity": it.quantity,
            "line_total": round(line, 2),
        })
    shipping = 0 if subtotal >= 60 else 6.5
    discount = 0.0
    if body.coupon and body.coupon.strip().upper() == "HIVE10":
        discount = round(subtotal * 0.1, 2)
    total = round(subtotal + shipping - discount, 2)
    doc = {
        "user_id": str(user["_id"]),
        "items": items_full,
        "address": body.address.model_dump(),
        "coupon": (body.coupon or "").strip().upper() or None,
        "subtotal": round(subtotal, 2),
        "shipping": shipping,
        "discount": discount,
        "total": total,
        "status": "processing",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "order_number": f"HQ-{uuid.uuid4().hex[:8].upper()}",
    }
    res = await db.orders.insert_one(doc)
    doc["id"] = str(res.inserted_id)
    doc.pop("_id", None)
    return doc


@api.get("/orders")
async def list_orders(user=Depends(get_current_user)):
    cursor = db.orders.find({"user_id": str(user["_id"])}).sort("created_at", -1)
    orders = await cursor.to_list(200)
    for o in orders:
        o["id"] = str(o.pop("_id"))
    return orders


# ---------- Wishlist ---------- #
@api.get("/wishlist")
async def get_wishlist(user=Depends(get_current_user)):
    ids = user.get("wishlist", [])
    if not ids:
        return []
    obj_ids = []
    for i in ids:
        try:
            obj_ids.append(ObjectId(i))
        except Exception:
            continue
    products = await db.products.find({"_id": {"$in": obj_ids}}).to_list(200)
    for p in products:
        p["id"] = str(p.pop("_id"))
    return products


@api.post("/wishlist")
async def add_wishlist(body: WishlistIn, user=Depends(get_current_user)):
    await db.users.update_one(
        {"_id": user["_id"]},
        {"$addToSet": {"wishlist": body.product_id}},
    )
    return {"message": "Added"}


@api.delete("/wishlist/{product_id}")
async def remove_wishlist(product_id: str, user=Depends(get_current_user)):
    await db.users.update_one(
        {"_id": user["_id"]},
        {"$pull": {"wishlist": product_id}},
    )
    return {"message": "Removed"}


# ---------- Addresses & Profile ---------- #
@api.get("/addresses")
async def get_addresses(user=Depends(get_current_user)):
    return user.get("addresses", [])


@api.post("/addresses")
async def add_address(body: AddressIn, user=Depends(get_current_user)):
    entry = body.model_dump()
    entry["id"] = str(uuid.uuid4())
    await db.users.update_one(
        {"_id": user["_id"]},
        {"$push": {"addresses": entry}},
    )
    return entry


@api.delete("/addresses/{address_id}")
async def delete_address(address_id: str, user=Depends(get_current_user)):
    await db.users.update_one(
        {"_id": user["_id"]},
        {"$pull": {"addresses": {"id": address_id}}},
    )
    return {"message": "Removed"}


@api.patch("/profile")
async def update_profile(body: ProfileUpdateIn, user=Depends(get_current_user)):
    updates = {k: v for k, v in body.model_dump().items() if v is not None}
    if updates:
        await db.users.update_one({"_id": user["_id"]}, {"$set": updates})
    updated = await db.users.find_one({"_id": user["_id"]})
    return _user_public(updated)


# ---------- Seed ---------- #
PRODUCTS_SEED = [
    {
        "slug": "wildflower-raw-honey",
        "name": "Wildflower Raw Honey",
        "tagline": "Meadow-blossom, unfiltered",
        "price": 24.0,
        "weight": "500g",
        "category": "Raw",
        "featured": True,
        "image": "https://images.unsplash.com/photo-1587049352851-8d4e89133924?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxob25leSUyMGphcnxlbnwwfHx8fDE3ODUzMTY3MzN8MA&ixlib=rb-4.1.0&q=85",
        "gallery": [
            "https://images.unsplash.com/photo-1587049352851-8d4e89133924?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxob25leSUyMGphcnxlbnwwfHx8fDE3ODUzMTY3MzN8MA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1654515722385-c684c5331c04?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxob25leSUyMGphcnxlbnwwfHx8fDE3ODUzMTY3MzN8MA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1773957949275-da0b3c04647e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwzfHxwdXJlJTIwaG9uZXljb21iJTIwbmF0dXJhbCUyMGNsb3NlJTIwdXB8ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
        ],
        "description": "A luminous, unfiltered honey drawn from wild meadow blossoms. Layered floral notes with a lingering, buttery finish.",
        "benefits": ["Rich in antioxidants", "Natural energy source", "Soothes throat", "Unpasteurised"],
        "ingredients": ["100% raw wildflower honey"],
        "nutrition": {"serving": "1 tbsp (21g)", "calories": 64, "sugars": "17g", "carbs": "17g"},
        "usage": "Drizzle over yoghurt, stir into warm tea, or take a spoonful straight from the jar.",
        "stock": 42,
    },
    {
        "slug": "manuka-reserve",
        "name": "Manuka Reserve",
        "tagline": "MGO 400+, cellar aged",
        "price": 89.0,
        "weight": "250g",
        "category": "Reserve",
        "featured": True,
        "image": "https://images.unsplash.com/photo-1654515722385-c684c5331c04?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxob25leSUyMGphcnxlbnwwfHx8fDE3ODUzMTY3MzN8MA&ixlib=rb-4.1.0&q=85",
        "gallery": [
            "https://images.unsplash.com/photo-1654515722385-c684c5331c04?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxob25leSUyMGphcnxlbnwwfHx8fDE3ODUzMTY3MzN8MA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1773957949275-da0b3c04647e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwzfHxwdXJlJTIwaG9uZXljb21iJTIwbmF0dXJhbCUyMGNsb3NlJTIwdXB8ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
        ],
        "description": "Our darkest, most concentrated harvest. Cellar aged for eighteen months to develop a smoky, medicinal depth.",
        "benefits": ["MGO 400+ certified", "Immunity support", "Skin & wound care", "Deep umami profile"],
        "ingredients": ["100% raw Manuka honey"],
        "nutrition": {"serving": "1 tbsp (21g)", "calories": 60, "sugars": "16g", "carbs": "17g"},
        "usage": "Take a small spoonful daily. Best enjoyed neat to preserve enzymes.",
        "stock": 18,
    },
    {
        "slug": "acacia-blossom",
        "name": "Acacia Blossom",
        "tagline": "Pale, delicate, floral",
        "price": 28.0,
        "weight": "500g",
        "category": "Single Origin",
        "featured": True,
        "image": "https://images.unsplash.com/photo-1773957949275-da0b3c04647e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwzfHxwdXJlJTIwaG9uZXljb21iJTIwbmF0dXJhbCUyMGNsb3NlJTIwdXB8ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
        "gallery": [
            "https://images.unsplash.com/photo-1773957949275-da0b3c04647e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwzfHxwdXJlJTIwaG9uZXljb21iJTIwbmF0dXJhbCUyMGNsb3NlJTIwdXB8ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1653045649098-4fa866974b43?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwzfHx3aWxkZmxvd2VycyUyMG5hdHVyZSUyMGJlZXMlMjBwb2xsZW58ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
        ],
        "description": "Crystal-pale honey pressed from acacia blossoms. Barely floral on the nose, glassy sweet, and impossibly smooth.",
        "benefits": ["Slow crystallising", "Low glycemic profile", "Gentle sweetness", "Ideal for tea"],
        "ingredients": ["100% raw acacia honey"],
        "nutrition": {"serving": "1 tbsp (21g)", "calories": 62, "sugars": "17g", "carbs": "17g"},
        "usage": "Ideal in tea, cocktails, or brushed onto warm sourdough.",
        "stock": 34,
    },
    {
        "slug": "forest-wildflower",
        "name": "Forest Wildflower",
        "tagline": "Deep amber, resinous",
        "price": 32.0,
        "weight": "350g",
        "category": "Single Origin",
        "featured": False,
        "image": "https://images.unsplash.com/photo-1539313373344-88bbfb9ac83f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwyfHx3aWxkZmxvd2VycyUyMG5hdHVyZSUyMGJlZXMlMjBwb2xsZW58ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
        "gallery": [
            "https://images.unsplash.com/photo-1539313373344-88bbfb9ac83f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwyfHx3aWxkZmxvd2VycyUyMG5hdHVyZSUyMGJlZXMlMjBwb2xsZW58ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1590334280249-a8f0c9f46a1b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDR8MHwxfHNlYXJjaHw0fHxiZWVrZWVwZXIlMjBoYXJ2ZXN0aW5nJTIwaG9uZXklMjBuYXR1cmV8ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
        ],
        "description": "A dark, resinous honey gathered from high-canopy forest blossoms. Notes of caramel, smoke and pine.",
        "benefits": ["Rich in minerals", "Deep amber colour", "Robust flavour"],
        "ingredients": ["100% raw forest honey"],
        "nutrition": {"serving": "1 tbsp (21g)", "calories": 64, "sugars": "17g", "carbs": "17g"},
        "usage": "Perfect with sharp cheeses, roasted meats or dark rye.",
        "stock": 22,
    },
    {
        "slug": "orange-blossom",
        "name": "Orange Blossom",
        "tagline": "Citrus grove, sunlit",
        "price": 26.0,
        "weight": "500g",
        "category": "Single Origin",
        "featured": False,
        "image": "https://images.unsplash.com/photo-1653045649098-4fa866974b43?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwzfHx3aWxkZmxvd2VycyUyMG5hdHVyZSUyMGJlZXMlMjBwb2xsZW58ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
        "gallery": [
            "https://images.unsplash.com/photo-1653045649098-4fa866974b43?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwzfHx3aWxkZmxvd2VycyUyMG5hdHVyZSUyMGJlZXMlMjBwb2xsZW58ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1587049352851-8d4e89133924?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxob25leSUyMGphcnxlbnwwfHx8fDE3ODUzMTY3MzN8MA&ixlib=rb-4.1.0&q=85",
        ],
        "description": "A luminous, citrus-scented honey drawn from Mediterranean orange groves. Bright, aromatic and softly perfumed.",
        "benefits": ["Bright citrus aroma", "Delicate sweetness", "Great in dressings"],
        "ingredients": ["100% raw orange blossom honey"],
        "nutrition": {"serving": "1 tbsp (21g)", "calories": 63, "sugars": "17g", "carbs": "17g"},
        "usage": "Whisk into vinaigrettes, or drizzle onto fresh ricotta with olive oil.",
        "stock": 39,
    },
    {
        "slug": "chestnut-dark",
        "name": "Chestnut Dark",
        "tagline": "Bitter-edged, complex",
        "price": 34.0,
        "weight": "350g",
        "category": "Reserve",
        "featured": True,
        "image": "https://images.unsplash.com/photo-1590334280249-a8f0c9f46a1b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDR8MHwxfHNlYXJjaHw0fHxiZWVrZWVwZXIlMjBoYXJ2ZXN0aW5nJTIwaG9uZXklMjBuYXR1cmV8ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
        "gallery": [
            "https://images.unsplash.com/photo-1590334280249-a8f0c9f46a1b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDR8MHwxfHNlYXJjaHw0fHxiZWVrZWVwZXIlMjBoYXJ2ZXN0aW5nJTIwaG9uZXklMjBuYXR1cmV8ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
            "https://images.unsplash.com/photo-1539313373344-88bbfb9ac83f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwyfHx3aWxkZmxvd2VycyUyMG5hdHVyZSUyMGJlZXMlMjBwb2xsZW58ZW58MHx8fHwxNzg1MzE2NzEwfDA&ixlib=rb-4.1.0&q=85",
        ],
        "description": "A viscous, mahogany honey with a bittersweet edge. Chestnut forest origin, small-batch pressed by hand.",
        "benefits": ["Iron-rich profile", "Complex bitter notes", "Small-batch"],
        "ingredients": ["100% raw chestnut honey"],
        "nutrition": {"serving": "1 tbsp (21g)", "calories": 60, "sugars": "17g", "carbs": "17g"},
        "usage": "Stir into strong coffee, glaze roasted vegetables, or pair with aged pecorino.",
        "stock": 15,
    },
]


async def seed_data():
    # indexes
    await db.users.create_index("email", unique=True)
    await db.products.create_index("slug", unique=True)

    # seed products
    for prod in PRODUCTS_SEED:
        await db.products.update_one(
            {"slug": prod["slug"]},
            {"$setOnInsert": {**prod, "created_at": datetime.now(timezone.utc).isoformat()}},
            upsert=True,
        )

    # seed admin
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@honique.farm")
    admin_password = os.environ.get("ADMIN_PASSWORD", "admin123")
    existing = await db.users.find_one({"email": admin_email})
    if not existing:
        await db.users.insert_one({
            "email": admin_email,
            "password_hash": hash_password(admin_password),
            "name": "Honique Admin",
            "role": "admin",
            "created_at": datetime.now(timezone.utc),
        })
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": hash_password(admin_password)}},
        )

    # seed test customer
    test_email = "sarah@honique.farm"
    test_password = "Sarah@Honique2026"
    if not await db.users.find_one({"email": test_email}):
        await db.users.insert_one({
            "email": test_email,
            "password_hash": hash_password(test_password),
            "name": "Sarah Whitcombe",
            "role": "customer",
            "created_at": datetime.now(timezone.utc),
        })


@app.on_event("startup")
async def on_startup():
    await seed_data()


@app.on_event("shutdown")
async def on_shutdown():
    client.close()


# CORS – explicit origin allows credentials from same-site frontend
_allowed_origins = [FRONTEND_URL, "http://localhost:3000"]
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=_allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("honique")
