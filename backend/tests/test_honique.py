"""Honique Farms API tests - iteration 2 (2-product catalog)."""
import os
import uuid
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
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


# ---------- Products (iteration 2: 2 products only) ----------
def test_products_list_exactly_two(anon):
    r = anon.get(f"{API}/products")
    assert r.status_code == 200
    products = r.json()
    assert isinstance(products, list)
    assert len(products) == 2, f"expected 2 products, got {len(products)}"
    slugs = sorted(p["slug"] for p in products)
    assert slugs == ["honey-large", "honey-small"]
    for p in products:
        assert p["category"] == "Honey"
        assert p["name"] == "Honey"
    prices = {p["slug"]: p["price"] for p in products}
    assert prices["honey-small"] == 28
    assert prices["honey-large"] == 46


def test_product_honey_small_details(anon):
    r = anon.get(f"{API}/products/honey-small")
    assert r.status_code == 200
    p = r.json()
    assert p["slug"] == "honey-small"
    assert p["ingredients"] == ["Honey"]
    assert p["benefits"] == ["Pure honey", "No additives", "Small batch"]
    # ensure no forbidden claims
    blob = str(p).lower()
    for banned in ("cold pressed", "cold-pressed", "mgo", "cellar aged", "reserve", "40°c"):
        assert banned not in blob, f"forbidden term '{banned}' found in product"


def test_product_honey_large_details(anon):
    r = anon.get(f"{API}/products/honey-large")
    assert r.status_code == 200
    p = r.json()
    assert p["slug"] == "honey-large"
    assert p["price"] == 46


@pytest.mark.parametrize("slug", [
    "wildflower-raw-honey", "manuka-reserve", "acacia-blossom",
    "forest-wildflower", "orange-blossom", "chestnut-dark",
])
def test_old_slugs_return_404(anon, slug):
    r = anon.get(f"{API}/products/{slug}")
    assert r.status_code == 404


def test_categories_only_honey(anon):
    r = anon.get(f"{API}/categories")
    assert r.status_code == 200
    cats = r.json()
    assert cats == ["Honey"], f"expected only Honey, got {cats}"


# ---------- Auth regression ----------
def test_register_new_customer(anon):
    email = f"test_{uuid.uuid4().hex[:8]}@honique-test.com"
    s = requests.Session()
    r = s.post(f"{API}/auth/register", json={"name": "Tester", "email": email, "password": "TestPass@2026"})
    assert r.status_code in (200, 201), r.text
    data = r.json()
    assert data["user"]["email"] == email
    assert "access_token" in s.cookies.get_dict()


def test_login_and_me(admin_session):
    r = admin_session.get(f"{API}/auth/me")
    assert r.status_code == 200
    assert r.json()["email"] == ADMIN["email"]


def test_login_wrong_password(anon):
    r = requests.post(f"{API}/auth/login", json={"email": ADMIN["email"], "password": "wrongwrong"})
    assert r.status_code == 401


# ---------- Newsletter / Contact ----------
def test_newsletter(anon):
    email = f"nl_{uuid.uuid4().hex[:8]}@honique-test.com"
    r = anon.post(f"{API}/newsletter", json={"email": email})
    assert r.status_code in (200, 201)


def test_contact(anon):
    r = anon.post(f"{API}/contact", json={
        "name": "T", "email": "t@t.com", "subject": "Hi", "message": "Test"
    })
    assert r.status_code in (200, 201)


# ---------- Orders ----------
@pytest.fixture(scope="session")
def two_products(anon):
    r = anon.get(f"{API}/products", params={"sort": "price-asc"})
    prods = r.json()
    return prods[0], prods[1]


def test_create_order_totals(customer_session, two_products):
    p1, p2 = two_products
    payload = {
        "items": [
            {"product_id": p1["id"], "quantity": 1},
            {"product_id": p2["id"], "quantity": 2},
        ],
        "address": {
            "full_name": "Sarah T", "line1": "1 Bee Ln", "city": "Hive", "state": "CA",
            "postal_code": "90210", "country": "US", "phone": "555-1234"
        }
    }
    r = customer_session.post(f"{API}/orders", json=payload)
    assert r.status_code in (200, 201), r.text
    order = r.json()
    # subtotal = 28 + 46*2 = 120
    assert abs(order["subtotal"] - 120.0) < 0.01
    assert order["shipping"] == 0  # free above 60
    assert abs(order["total"] - 120.0) < 0.01
    assert order["order_number"].startswith("HQ-")


def test_create_order_hive10(customer_session, two_products):
    p1, p2 = two_products
    payload = {
        "items": [
            {"product_id": p1["id"], "quantity": 1},
            {"product_id": p2["id"], "quantity": 1},
        ],
        "address": {
            "full_name": "Sarah", "line1": "1 Bee Ln", "city": "Hive", "state": "CA",
            "postal_code": "90210", "country": "US", "phone": "555-1234"
        },
        "coupon": "HIVE10"
    }
    r = customer_session.post(f"{API}/orders", json=payload)
    assert r.status_code in (200, 201), r.text
    order = r.json()
    # subtotal = 28+46 = 74; discount = 7.4; shipping = 0
    assert abs(order["subtotal"] - 74.0) < 0.01
    assert abs(order["discount"] - 7.4) < 0.05
    assert abs(order["total"] - 66.6) < 0.05


def test_list_orders(customer_session):
    r = customer_session.get(f"{API}/orders")
    assert r.status_code == 200
    assert isinstance(r.json(), list)


# ---------- Wishlist / Addresses / Profile ----------
def test_wishlist(customer_session, two_products):
    pid = two_products[0]["id"]
    r = customer_session.post(f"{API}/wishlist", json={"product_id": pid})
    assert r.status_code in (200, 201)
    r = customer_session.get(f"{API}/wishlist")
    assert r.status_code == 200
    customer_session.delete(f"{API}/wishlist/{pid}")


def test_addresses(customer_session):
    payload = {"full_name": "Home", "line1": "123 Bee St", "city": "Hive", "state": "CA",
               "postal_code": "94000", "country": "US", "phone": "555-9999"}
    r = customer_session.post(f"{API}/addresses", json=payload)
    assert r.status_code in (200, 201)
    aid = r.json()["id"]
    r = customer_session.get(f"{API}/addresses")
    assert any(a["id"] == aid for a in r.json())
    customer_session.delete(f"{API}/addresses/{aid}")


def test_profile_update(customer_session):
    new_name = f"Sarah T {uuid.uuid4().hex[:4]}"
    r = customer_session.patch(f"{API}/profile", json={"name": new_name})
    assert r.status_code == 200
    r2 = customer_session.get(f"{API}/auth/me")
    assert r2.json()["name"] == new_name
