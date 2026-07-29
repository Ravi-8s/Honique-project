"""Honique Farms backend API tests."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL')
if not BASE_URL:
    # fallback: read from frontend/.env
    with open('/app/frontend/.env') as f:
        for line in f:
            if line.startswith('REACT_APP_BACKEND_URL='):
                BASE_URL = line.split('=', 1)[1].strip()
BASE_URL = BASE_URL.rstrip('/')
API = f"{BASE_URL}/api"


# ---------- Health ----------
def test_root_health():
    r = requests.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert "Honique" in data["message"]


# ---------- Products ----------
def test_get_products():
    r = requests.get(f"{API}/products")
    assert r.status_code == 200
    data = r.json()
    assert "products" in data
    products = data["products"]
    assert len(products) == 2
    ids = {p["id"] for p in products}
    assert ids == {"wildflower-raw", "forest-reserve"}
    for p in products:
        for f in ("id", "name", "weight", "price", "tagline", "description", "image"):
            assert f in p, f"missing {f}"
        assert isinstance(p["price"], (int, float))


# ---------- Newsletter ----------
def test_newsletter_valid_and_duplicate():
    email = f"TEST_{uuid.uuid4().hex[:8]}@example.com"
    r1 = requests.post(f"{API}/newsletter", json={"email": email})
    assert r1.status_code == 200
    d1 = r1.json()
    assert d1.get("ok") is True
    assert d1.get("already_subscribed") is False

    r2 = requests.post(f"{API}/newsletter", json={"email": email})
    assert r2.status_code == 200
    d2 = r2.json()
    assert d2.get("ok") is True
    assert d2.get("already_subscribed") is True


def test_newsletter_invalid_email():
    r = requests.post(f"{API}/newsletter", json={"email": "not-an-email"})
    assert r.status_code == 422


# ---------- Cart ----------
def test_cart_upsert_and_get():
    session_id = f"TEST_sess_{uuid.uuid4().hex[:8]}"
    items = [
        {"product_id": "wildflower-raw", "name": "Wildflower Raw Honey",
         "weight": "500g", "price": 24.0, "quantity": 2,
         "image": "https://example.com/a.jpg"},
        {"product_id": "forest-reserve", "name": "Forest Honey",
         "weight": "500g", "price": 34.0, "quantity": 1,
         "image": "https://example.com/b.jpg"},
    ]
    r = requests.post(f"{API}/cart", json={"session_id": session_id, "items": items})
    assert r.status_code == 200
    resp = r.json()
    assert resp.get("ok") is True
    assert resp.get("count") == 3

    g = requests.get(f"{API}/cart/{session_id}")
    assert g.status_code == 200
    data = g.json()
    assert data["session_id"] == session_id
    assert "_id" not in data
    assert len(data["items"]) == 2
    got = {i["product_id"]: i["quantity"] for i in data["items"]}
    assert got == {"wildflower-raw": 2, "forest-reserve": 1}


def test_cart_clear_with_empty_items():
    session_id = f"TEST_sess_{uuid.uuid4().hex[:8]}"
    requests.post(f"{API}/cart", json={"session_id": session_id, "items": [
        {"product_id": "wildflower-raw", "name": "x", "weight": "500g",
         "price": 24.0, "quantity": 1}
    ]})
    r = requests.post(f"{API}/cart", json={"session_id": session_id, "items": []})
    assert r.status_code == 200
    g = requests.get(f"{API}/cart/{session_id}").json()
    assert g["items"] == []


def test_cart_get_missing_session():
    session_id = f"TEST_missing_{uuid.uuid4().hex[:8]}"
    r = requests.get(f"{API}/cart/{session_id}")
    assert r.status_code == 200
    data = r.json()
    assert data["items"] == []
