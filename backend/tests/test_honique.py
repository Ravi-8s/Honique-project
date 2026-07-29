"""Honique Farms API tests - full coverage per review_request."""
import os
import uuid
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # fallback: read from frontend .env
    with open("/app/frontend/.env") as f:
        for line in f:
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")
API = f"{BASE_URL}/api"

ADMIN = {"email": "admin@honique.farm", "password": "Admin@Honique2026"}
CUSTOMER = {"email": "sarah@honique.farm", "password": "Sarah@Honique2026"}


@pytest.fixture(scope="session")
def anon():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    r = s.post(f"{API}/auth/login", json=ADMIN)
    assert r.status_code == 200, f"admin login failed: {r.status_code} {r.text}"
    return s


@pytest.fixture(scope="session")
def customer_session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    r = s.post(f"{API}/auth/login", json=CUSTOMER)
    assert r.status_code == 200, f"customer login failed: {r.status_code} {r.text}"
    return s


# ---------- Root ----------
def test_root(anon):
    r = anon.get(f"{API}/")
    assert r.status_code == 200
    d = r.json()
    assert d.get("message") == "Honique Farms API"
    assert d.get("tagline") == "Hive to Home"


# ---------- Products ----------
def test_products_list(anon):
    r = anon.get(f"{API}/products")
    assert r.status_code == 200
    products = r.json()
    assert isinstance(products, list)
    assert len(products) == 6
    keys = {"slug", "name", "price", "image", "tagline", "category", "benefits", "ingredients", "nutrition", "gallery"}
    for p in products:
        missing = keys - set(p.keys())
        assert not missing, f"product missing keys: {missing}"


def test_product_by_slug(anon):
    for slug in ("wildflower-raw-honey", "manuka-reserve"):
        r = anon.get(f"{API}/products/{slug}")
        assert r.status_code == 200, slug
        assert r.json()["slug"] == slug


def test_product_unknown_slug_404(anon):
    r = anon.get(f"{API}/products/does-not-exist-xyz")
    assert r.status_code == 404


def test_product_search_manuka(anon):
    r = anon.get(f"{API}/products", params={"q": "manuka"})
    assert r.status_code == 200
    products = r.json()
    assert any(p["slug"] == "manuka-reserve" for p in products)


def test_product_category_reserve(anon):
    r = anon.get(f"{API}/products", params={"category": "Reserve"})
    assert r.status_code == 200
    products = r.json()
    assert len(products) == 2
    for p in products:
        assert p["category"] == "Reserve"


def test_product_sort_price_asc(anon):
    r = anon.get(f"{API}/products", params={"sort": "price-asc"})
    assert r.status_code == 200
    prices = [p["price"] for p in r.json()]
    assert prices == sorted(prices)


def test_categories(anon):
    r = anon.get(f"{API}/categories")
    assert r.status_code == 200
    cats = r.json()
    assert cats == sorted(cats)
    for c in ("Raw", "Single Origin", "Reserve"):
        assert c in cats, f"missing category {c}"


# ---------- Auth ----------
def test_register_new_customer(anon):
    email = f"test_{uuid.uuid4().hex[:8]}@honique-test.com"
    s = requests.Session()
    r = s.post(f"{API}/auth/register", json={"name": "Tester", "email": email, "password": "TestPass@2026"})
    assert r.status_code in (200, 201), r.text
    data = r.json()
    assert "user" in data and "access_token" in data
    assert data["user"]["email"] == email
    # httpOnly cookie set
    assert "access_token" in s.cookies.get_dict()


def test_login_admin_and_wrong_password(anon):
    s = requests.Session()
    r = s.post(f"{API}/auth/login", json=ADMIN)
    assert r.status_code == 200
    assert "access_token" in s.cookies.get_dict()
    r2 = s.post(f"{API}/auth/login", json={"email": ADMIN["email"], "password": "wrongwrongwrong"})
    assert r2.status_code == 401


def test_me_with_and_without_cookie(admin_session):
    r = admin_session.get(f"{API}/auth/me")
    assert r.status_code == 200
    assert r.json()["email"] == ADMIN["email"]
    r2 = requests.get(f"{API}/auth/me")
    assert r2.status_code == 401


def test_logout_clears_cookies():
    s = requests.Session()
    s.post(f"{API}/auth/login", json=ADMIN)
    r = s.post(f"{API}/auth/logout")
    assert r.status_code == 200
    r2 = s.get(f"{API}/auth/me")
    assert r2.status_code == 401


# ---------- Newsletter / Contact ----------
def test_newsletter_idempotent(anon):
    email = f"nl_{uuid.uuid4().hex[:8]}@honique-test.com"
    r1 = anon.post(f"{API}/newsletter", json={"email": email})
    assert r1.status_code in (200, 201)
    r2 = anon.post(f"{API}/newsletter", json={"email": email})
    assert r2.status_code in (200, 201)


def test_contact(anon):
    r = anon.post(f"{API}/contact", json={
        "name": "T",
        "email": "t@t.com",
        "subject": "Hello",
        "message": "Test message"
    })
    assert r.status_code in (200, 201)


# ---------- Orders ----------
@pytest.fixture(scope="session")
def two_products(anon):
    r = anon.get(f"{API}/products", params={"sort": "price-asc"})
    prods = r.json()
    return prods[0], prods[1]


def test_create_order_computes_totals(customer_session, two_products):
    p1, p2 = two_products
    payload = {
        "items": [
            {"product_id": p1["id"] if "id" in p1 else p1.get("_id"), "quantity": 1},
            {"product_id": p2["id"] if "id" in p2 else p2.get("_id"), "quantity": 2},
        ],
        "address": {
            "full_name": "Sarah T", "line1": "1 Bee Ln", "city": "Hive", "state": "CA",
            "postal_code": "90210", "country": "US", "phone": "555-1234"
        }
    }
    r = customer_session.post(f"{API}/orders", json=payload)
    assert r.status_code in (200, 201), r.text
    order = r.json()
    subtotal = order["subtotal"]
    expected_ship = 0 if subtotal >= 60 else 6.5
    assert abs(order["shipping"] - expected_ship) < 0.01
    assert abs(order["total"] - (subtotal + expected_ship - order.get("discount", 0))) < 0.01
    assert order["order_number"].startswith("HQ-")


def test_create_order_with_coupon(customer_session, two_products):
    p1, p2 = two_products
    payload = {
        "items": [
            {"product_id": p1.get("id") or p1.get("_id"), "quantity": 1},
            {"product_id": p2.get("id") or p2.get("_id"), "quantity": 1},
        ],
        "address": {
            "full_name": "Sarah T", "line1": "1 Bee Ln", "city": "Hive", "state": "CA",
            "postal_code": "90210", "country": "US", "phone": "555-1234"
        },
        "coupon": "HIVE10"
    }
    r = customer_session.post(f"{API}/orders", json=payload)
    assert r.status_code in (200, 201), r.text
    order = r.json()
    assert order.get("discount", 0) > 0
    assert abs(order["discount"] - round(order["subtotal"] * 0.10, 2)) < 0.05


def test_get_orders(customer_session):
    r = customer_session.get(f"{API}/orders")
    assert r.status_code == 200
    orders = r.json()
    assert isinstance(orders, list)
    assert len(orders) >= 1


# ---------- Wishlist ----------
def test_wishlist_flow(customer_session, two_products):
    pid = two_products[0].get("id") or two_products[0].get("_id")
    r = customer_session.post(f"{API}/wishlist", json={"product_id": pid})
    assert r.status_code in (200, 201), r.text
    r = customer_session.get(f"{API}/wishlist")
    assert r.status_code == 200
    items = r.json()
    assert any((it.get("id") or it.get("_id") or it.get("slug")) for it in items)
    r = customer_session.delete(f"{API}/wishlist/{pid}")
    assert r.status_code in (200, 204)


# ---------- Addresses ----------
def test_addresses_flow(customer_session):
    payload = {
        "full_name": "Home", "line1": "123 Bee St", "city": "Hive", "state": "CA",
        "postal_code": "94000", "country": "US", "phone": "555-9999"
    }
    r = customer_session.post(f"{API}/addresses", json=payload)
    assert r.status_code in (200, 201), r.text
    addr = r.json()
    aid = addr.get("id") or addr.get("_id")
    assert aid
    r = customer_session.get(f"{API}/addresses")
    assert r.status_code == 200
    assert any((a.get("id") or a.get("_id")) == aid for a in r.json())
    r = customer_session.delete(f"{API}/addresses/{aid}")
    assert r.status_code in (200, 204)


# ---------- Profile ----------
def test_profile_update(customer_session):
    new_name = f"Sarah T {uuid.uuid4().hex[:4]}"
    r = customer_session.patch(f"{API}/profile", json={"name": new_name})
    assert r.status_code == 200, r.text
    r2 = customer_session.get(f"{API}/auth/me")
    assert r2.json()["name"] == new_name
