from flask import Flask, request, jsonify, send_from_directory
import sqlite3
from flask_cors import CORS
from datetime import datetime
import os

app = Flask(__name__, static_folder='..', static_url_path='')
CORS(app)

# Connect to database
def get_db():
    conn = sqlite3.connect("database.db", timeout=10.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    return conn

# Initialize all database tables
def init_db():
    conn = get_db()
    
    # Admin table
    conn.execute('''
        CREATE TABLE IF NOT EXISTS admin(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT,
            password TEXT
        )
    ''')

    cursor = conn.execute("SELECT * FROM admin WHERE username = ?", ('admin',))
    if cursor.fetchone() is None:
        conn.execute(
            "INSERT INTO admin(username, password) VALUES (?, ?)",
            ('admin', 'admin123')
        )

    # Menu table
    conn.execute('''
        CREATE TABLE IF NOT EXISTS menu (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            price INTEGER,
            category TEXT
        )
    ''')

    # Orders table
    conn.execute('''
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT,
            customer_phone TEXT,
            total_amount INTEGER,
            status TEXT DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            admin_deleted INTEGER DEFAULT 0,
            customer_hidden INTEGER DEFAULT 0
        )
    ''')

    # Migration: Add new columns if they don't exist
    try:
        conn.execute("ALTER TABLE orders ADD COLUMN admin_deleted INTEGER DEFAULT 0")
    except:
        pass  # Column already exists
    
    try:
        conn.execute("ALTER TABLE orders ADD COLUMN customer_hidden INTEGER DEFAULT 0")
    except:
        pass  # Column already exists

    # Order items table (links orders to menu items)
    conn.execute('''
        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER,
            menu_id INTEGER,
            quantity INTEGER,
            price INTEGER,
            FOREIGN KEY (order_id) REFERENCES orders(id),
            FOREIGN KEY (menu_id) REFERENCES menu(id)
        )
    ''')

    # Add sample menu items if table is empty
    cursor = conn.execute("SELECT COUNT(*) FROM menu")
    if cursor.fetchone()[0] == 0:
        sample_items = [
            # Starters
            ('Veg Spring Rolls', 180, 'veg'),
            ('French Fries', 150, 'veg'),
            ('Chicken MOMO', 220, 'nonveg'),
            ('Veg MOMO', 180, 'veg'),
            ('Chicken Soup', 160, 'nonveg'),
            ('Veg Soup', 140, 'veg'),
            # Main Course (Veg)
            ('Veg Fried Rice', 250, 'veg'),
            ('Paneer Butter Masala', 320, 'veg'),
            ('Dal Tadka', 220, 'veg'),
            ('Veg Chowmein', 240, 'veg'),
            ('Plain Rice', 120, 'veg'),
            # Main Course (Non-Veg)
            ('Chicken Fried Rice', 300, 'nonveg'),
            ('Chicken Curry', 350, 'nonveg'),
            ('Chicken Chowmein', 280, 'nonveg'),
            ('Egg Curry', 260, 'nonveg'),
            # Fast Food
            ('Veg Burger', 180, 'veg'),
            ('Chicken Burger', 220, 'nonveg'),
            ('Cheese Sandwich', 200, 'veg'),
            ('Chicken Pizza', 450, 'nonveg'),
            ('Veg Pizza', 400, 'veg'),
            # Desserts
            ('Ice Cream (Vanilla/Chocolate)', 120, 'dessert'),
            ('Gulab Jamun', 100, 'dessert'),
            ('Brownie', 180, 'dessert'),
            # Beverages
            ('Tea', 40, 'drinks'),
            ('Coffee', 80, 'drinks'),
            ('Cold Drink', 90, 'drinks'),
            ('Fresh Lime Soda', 100, 'drinks'),
            ('Mineral Water', 50, 'drinks'),
        ]
        for name, price, category in sample_items:
            conn.execute(
                "INSERT INTO menu(name, price, category) VALUES (?, ?, ?)",
                (name, price, category)
            )

    conn.commit()
    conn.close()

init_db()

# Admin login
@app.route("/admin/login", methods=["POST"])
def admin_login():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    conn = get_db()
    cursor = conn.execute("SELECT * FROM admin WHERE username=? AND password=?", (username, password))
    admin = cursor.fetchone()
    conn.close()

    if admin:
        return jsonify({"success": True})
    return jsonify({"success": False}), 401

# Menu endpoints
@app.route("/menu", methods=["GET", "POST"])
def menu():
    conn = get_db()

    if request.method == "POST":
        data = request.json
        conn.execute(
            "INSERT INTO menu(name, price, category) VALUES (?, ?, ?)",
            (data["name"], data["price"], data["category"])
        )
        conn.commit()
        conn.close()
        return jsonify({"success": True})

    items = conn.execute("SELECT * FROM menu").fetchall()
    conn.close()
    return jsonify([dict(item) for item in items])

# Get single menu item
@app.route("/menu/<int:item_id>", methods=["GET"])
def get_menu_item(item_id):
    conn = get_db()
    item = conn.execute("SELECT * FROM menu WHERE id = ?", (item_id,)).fetchone()
    conn.close()
    if item:
        return jsonify(dict(item))
    return jsonify({"error": "Item not found"}), 404

# Update menu item
@app.route("/menu/<int:item_id>", methods=["PUT"])
def update_menu_item(item_id):
    data = request.json
    conn = get_db()
    conn.execute(
        "UPDATE menu SET name=?, price=?, category=? WHERE id=?",
        (data["name"], data["price"], data["category"], item_id)
    )
    conn.commit()
    conn.close()
    return jsonify({"success": True})

# Delete menu item
@app.route("/menu/<int:item_id>", methods=["DELETE"])
def delete_menu_item(item_id):
    conn = get_db()
    conn.execute("DELETE FROM menu WHERE id=?", (item_id,))
    conn.commit()
    conn.close()
    return jsonify({"success": True})

# Place order
@app.route("/orders", methods=["POST"])
def place_order():
    try:
        data = request.json
        conn = get_db()
        
        # Create order
        cursor = conn.execute(
            "INSERT INTO orders(customer_name, customer_phone, total_amount, admin_deleted, customer_hidden) VALUES (?, ?, ?, 0, 0)",
            (data["customer_name"], data["customer_phone"], data["total_amount"])
        )
        order_id = cursor.lastrowid
        
        # Add order items
        for item in data["items"]:
            conn.execute(
                "INSERT INTO order_items(order_id, menu_id, quantity, price) VALUES (?, ?, ?, ?)",
                (order_id, item["id"], item["quantity"], item["price"])
            )
        
        conn.commit()
        conn.close()
        return jsonify({"success": True, "order_id": order_id})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

# Get all orders
@app.route("/orders", methods=["GET"])
def get_orders():
    conn = get_db()
    # Show only orders not deleted by admin
    orders = conn.execute("SELECT * FROM orders WHERE admin_deleted=0 ORDER BY created_at DESC").fetchall()
    
    result = []
    for order in orders:
        order_dict = dict(order)
        # Get items for this order
        items = conn.execute(
            "SELECT oi.*, m.name as menu_name FROM order_items oi JOIN menu m ON oi.menu_id=m.id WHERE oi.order_id=?",
            (order['id'],)
        ).fetchall()
        order_dict['order_items'] = [dict(item) for item in items]
        result.append(order_dict)
    
    conn.close()
    return jsonify(result)

# Get order details
@app.route("/orders/<int:order_id>", methods=["GET"])
def get_order(order_id):
    conn = get_db()
    order = conn.execute("SELECT * FROM orders WHERE id=?", (order_id,)).fetchone()
    
    if not order:
        conn.close()
        return jsonify({"error": "Order not found"}), 404
    
    items = conn.execute(
        "SELECT oi.*, m.name as menu_name FROM order_items oi JOIN menu m ON oi.menu_id=m.id WHERE oi.order_id=?",
        (order_id,)
    ).fetchall()
    conn.close()
    
    order_dict = dict(order)
    order_dict['order_items'] = [dict(item) for item in items]
    return jsonify(order_dict)

# Update order status
@app.route("/orders/<int:order_id>", methods=["PUT"])
def update_order_status(order_id):
    data = request.json
    conn = get_db()
    conn.execute("UPDATE orders SET status=? WHERE id=?", (data["status"], order_id))
    conn.commit()
    conn.close()
    return jsonify({"success": True})

# Delete order (soft delete by admin)
@app.route("/orders/<int:order_id>", methods=["DELETE"])
def delete_order(order_id):
    data = request.json or {}
    delete_type = data.get('type', 'admin')  # 'admin' or 'customer'
    
    conn = get_db()
    try:
        if delete_type == 'customer':
            # Customer hides order from their view
            conn.execute("UPDATE orders SET customer_hidden=1 WHERE id=?", (order_id,))
        else:
            # Admin deletes order from their view
            conn.execute("UPDATE orders SET admin_deleted=1 WHERE id=?", (order_id,))
        
        conn.commit()
        conn.close()
        return jsonify({"success": True, "message": "Order deleted successfully"})
    except Exception as e:
        conn.close()
        return jsonify({"success": False, "error": str(e)}), 400

# Get customer's orders (filtered by customer_hidden)
@app.route("/customer/orders", methods=["GET"])
def get_customer_orders():
    conn = get_db()
    # Show only orders not hidden by customer (include orders deleted by admin)
    orders = conn.execute("SELECT * FROM orders WHERE customer_hidden=0 ORDER BY created_at DESC").fetchall()
    
    result = []
    for order in orders:
        order_dict = dict(order)
        # Get items for this order
        items = conn.execute(
            "SELECT oi.*, m.name as menu_name FROM order_items oi JOIN menu m ON oi.menu_id=m.id WHERE oi.order_id=?",
            (order['id'],)
        ).fetchall()
        order_dict['order_items'] = [dict(item) for item in items]
        result.append(order_dict)
    
    conn.close()
    return jsonify(result)

# Serve static files (HTML, CSS, JS)
@app.route('/')
def serve_index():
    return send_from_directory('..', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    # Serve from parent directory
    try:
        return send_from_directory('..', filename)
    except:
        return jsonify({'error': 'File not found'}), 404

if __name__ == "__main__":
    app.run(debug=True)
