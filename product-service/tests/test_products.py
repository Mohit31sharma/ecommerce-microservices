import pytest
import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'app'))
from main import app

@pytest.fixture
def client():
    app.config["TESTING"] = True
    with app.test_client() as client:
        yield client

def test_health(client):
    res = client.get("/health")
    assert res.status_code == 200
    assert res.get_json()["status"] == "healthy"

def test_get_all_products(client):
    res = client.get("/products")
    assert res.status_code == 200
    data = res.get_json()
    assert "products" in data
    assert data["count"] == 5

def test_get_single_product(client):
    res = client.get("/products/1")
    assert res.status_code == 200
    assert res.get_json()["name"] == "Laptop Pro"

def test_product_not_found(client):
    res = client.get("/products/999")
    assert res.status_code == 404

def test_get_by_category(client):
    res = client.get("/products/category/Electronics")
    assert res.status_code == 200
    data = res.get_json()
    assert data["count"] == 2