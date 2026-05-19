from flask import Flask, jsonify
import os

app = Flask(__name__)

# Mock product database
PRODUCTS = [
    {"id": 1, "name": "Laptop Pro", "price": 1299.99, "stock": 50, "category": "Electronics"},
    {"id": 2, "name": "Wireless Headphones", "price": 199.99, "stock": 120, "category": "Electronics"},
    {"id": 3, "name": "Running Shoes", "price": 89.99, "stock": 200, "category": "Sports"},
    {"id": 4, "name": "Coffee Maker", "price": 59.99, "stock": 75, "category": "Kitchen"},
    {"id": 5, "name": "Yoga Mat", "price": 29.99, "stock": 300, "category": "Sports"},
]

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "healthy", "service": "product-service"}), 200

@app.route("/products", methods=["GET"])
def get_products():
    return jsonify({"products": PRODUCTS, "count": len(PRODUCTS)}), 200

@app.route("/products/<int:product_id>", methods=["GET"])
def get_product(product_id):
    product = next((p for p in PRODUCTS if p["id"] == product_id), None)
    if not product:
        return jsonify({"error": "Product not found"}), 404
    return jsonify(product), 200

@app.route("/products/category/<string:category>", methods=["GET"])
def get_by_category(category):
    filtered = [p for p in PRODUCTS if p["category"].lower() == category.lower()]
    return jsonify({"products": filtered, "count": len(filtered)}), 200

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(host="0.0.0.0", port=port, debug=False)