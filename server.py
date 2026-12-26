import hashlib
import hmac
import json
import os
import secrets
import sqlite3
import threading
import time
import webbrowser
from http import HTTPStatus
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse


ROOT = Path(__file__).resolve().parent
DB_PATH = Path(os.environ.get("SHOP_DB_PATH", str(ROOT / "shop.db")))
HOST = os.environ.get("HOST", os.environ.get("SHOP_HOST", "127.0.0.1"))
PORT = int(os.environ.get("PORT", os.environ.get("SHOP_PORT", "8000")))
IS_PRODUCTION = os.environ.get("SHOP_ENV", "").lower() == "production"
COOKIE_NAME = "flipkart_demo_session"
SESSION_TTL = 60 * 60 * 24 * 7
SESSIONS = {}
SESSIONS_LOCK = threading.Lock()

CATEGORIES = [
    "Mobiles", "Electronics", "Fashion", "Home", "Appliances", "Beauty",
    "Grocery", "Sports", "Books", "Toys",
]

SEED_PRODUCTS = [
    ("Nova X Smartphone", "Mobiles", 18999, 24999, "📱", "6.7-inch display · 128 GB · 5G", 4.5),
    ("AeroBook 14 Laptop", "Electronics", 42990, 55990, "💻", "14-inch display · 16 GB RAM · 512 GB SSD", 4.4),
    ("Sonic Wireless Headphones", "Electronics", 2499, 4999, "🎧", "Noise reduction · 40-hour battery", 4.3),
    ("Pulse Smart Watch", "Electronics", 3299, 7999, "⌚", "AMOLED display · health tracking", 4.2),
    ("Everyday Cotton Shirt", "Fashion", 899, 1799, "👔", "Regular fit · breathable cotton", 4.1),
    ("Classic Running Shoes", "Fashion", 1499, 2999, "👟", "Lightweight sole · all-day comfort", 4.4),
    ("Cloud Comfort Cushion", "Home", 699, 1299, "🛋️", "Soft-touch fabric · set of 2", 4.0),
    ("Daily Care Skincare Set", "Beauty", 549, 899, "🧴", "Gentle daily essentials · 3 pieces", 4.2),
    ("Kitchen Mixer Pro", "Home", 2199, 3499, "🍳", "Three speed settings · easy clean", 4.3),
    ("Farm Fresh Snack Box", "Grocery", 399, 599, "🥜", "Assorted roasted snacks · 500 g", 4.0),
    ("Flex Yoga Mat", "Sports", 799, 1499, "🧘", "Non-slip surface · 6 mm cushioning", 4.4),
    ("The Curious Reader", "Books", 349, 499, "📚", "Paperback · an uplifting read", 4.6),
    ("Build & Play Blocks", "Toys", 599, 999, "🧸", "Creative building set · ages 5+", 4.5),
    ("Compact Bluetooth Speaker", "Electronics", 1299, 2499, "🔊", "Portable sound · splash resistant", 4.1),
    ("Travel Daypack", "Fashion", 1099, 1999, "🎒", "Lightweight · roomy 22 L capacity", 4.2),
    ("Ceramic Table Lamp", "Home", 1199, 1899, "💡", "Warm ambient light · modern design", 4.3),
    ("CloudLite Budget Tablet", "Mobiles", 16999, 22999, "📟", "Large screen · 128 GB storage · Wi-Fi", 4.3),
    ("Snap 5G Smartphone", "Mobiles", 12999, 17999, "📱", "Bright display · all-day battery · 5G", 4.2),
    ("BreezePro Tower Fan", "Appliances", 2599, 3999, "🌀", "Quiet oscillating fan · three speed settings", 4.2),
    ("SoundBeam Bluetooth Speaker", "Electronics", 1799, 3299, "🔈", "Room-filling sound · portable design", 4.4),
    ("FastCharge Power Bank", "Electronics", 999, 1599, "🔋", "10,000 mAh capacity · fast charging", 4.1),
    ("HomeBrew Air Fryer", "Home", 3999, 5999, "🍟", "4-litre capacity · easy-clean basket", 4.4),
    ("Nonstick Cookware Set", "Home", 1899, 2899, "🍲", "Three-piece everyday cooking set", 4.2),
    ("Everyday Tote Bag", "Fashion", 799, 1499, "👜", "Lightweight carry-all · roomy interior", 4.1),
    ("Classic Dial Watch", "Fashion", 1299, 2499, "⌚", "Minimal dial · comfortable strap", 4.3),
    ("SunGlow Sunscreen SPF 50", "Beauty", 399, 599, "☀️", "Lightweight daily sun protection", 4.2),
    ("Gentle Skin Cleanser", "Beauty", 299, 449, "🧼", "Daily face wash · gentle formula", 4.0),
    ("Mountain Roast Coffee", "Grocery", 449, 599, "☕", "Freshly roasted ground coffee · 250 g", 4.5),
    ("Breakfast Pantry Box", "Grocery", 599, 799, "🥣", "A handy mix of breakfast favourites", 4.1),
    ("Adjustable Dumbbell Pair", "Sports", 2299, 3499, "🏋️", "Compact strength-training set", 4.3),
    ("Pro Match Football", "Sports", 699, 999, "⚽", "Durable training ball · size 5", 4.2),
    ("Colorful World Atlas", "Books", 399, 549, "🌍", "Illustrated atlas · paperback edition", 4.5),
    ("Watercolor Starter Kit", "Books", 499, 799, "🎨", "Beginner-friendly painting set", 4.4),
    ("Wooden Shape Sorter", "Toys", 449, 699, "🧩", "Colorful early-learning play set", 4.3),
    ("500-Piece Nature Puzzle", "Toys", 349, 549, "🧩", "Relaxing landscape jigsaw puzzle", 4.4),
]

GENERATED_CATALOG = {
    "Mobiles": ("📱", 799, 22000, [
        "Smartphone", "Tablet", "Phone Case", "Screen Protector", "USB-C Charger",
        "Power Bank", "Wireless Earbuds", "Mobile Tripod", "Car Mount", "Bluetooth Tracker",
    ]),
    "Electronics": ("🎧", 299, 18000, [
        "Headphones", "Bluetooth Speaker", "Webcam", "Monitor Light", "USB Hub",
        "Gaming Mouse", "Mechanical Keyboard", "Portable SSD", "Wi-Fi Router", "Microphone",
    ]),
    "Fashion": ("👕", 199, 6500, [
        "Cotton T-Shirt", "Casual Shirt", "Denim Jacket", "Running Shoes", "Everyday Backpack",
        "Tote Bag", "Wrist Watch", "Sunglasses", "Cotton Scarf", "Travel Wallet",
    ]),
    "Home": ("🏠", 249, 7000, [
        "Table Lamp", "Cushion Set", "Bedsheet Set", "Storage Basket", "Ceramic Vase",
        "Cookware Set", "Wall Clock", "Shoe Rack", "Table Runner", "Desk Organizer",
    ]),
    "Appliances": ("🌀", 699, 14000, [
        "Air Fryer", "Tower Fan", "Mixer Grinder", "Electric Kettle", "Toaster",
        "Rice Cooker", "Hand Vacuum", "Steam Iron", "Room Heater", "Juicer",
    ]),
    "Beauty": ("🧴", 99, 3500, [
        "Face Cleanser", "Sunscreen SPF 50", "Shampoo", "Moisturizer", "Hair Oil",
        "Lip Balm", "Makeup Brush Set", "Hand Cream", "Face Serum", "Bath Set",
    ]),
    "Grocery": ("🥜", 49, 1800, [
        "Ground Coffee", "Green Tea", "Breakfast Cereal", "Dry Fruit Mix", "Pasta Pack",
        "Basmati Rice", "Olive Oil", "Snack Box", "Honey Jar", "Protein Granola",
    ]),
    "Sports": ("🏃", 149, 8000, [
        "Yoga Mat", "Dumbbell Set", "Football", "Training Cone Set", "Cycling Gloves",
        "Resistance Bands", "Water Bottle", "Cricket Bat", "Skipping Rope", "Tennis Ball Set",
    ]),
    "Books": ("📚", 99, 1200, [
        "Mystery Novel", "Science Fiction Novel", "World Atlas", "Recipe Book", "Art Journal",
        "Nature Guide", "Learning Workbook", "Travel Stories", "Short Story Collection", "Puzzle Book",
    ]),
    "Toys": ("🧸", 149, 5000, [
        "Building Blocks", "Wooden Shape Sorter", "Plush Bear", "Puzzle Set", "Toy Train",
        "Art Kit", "Board Game", "Robot Kit", "Doll House", "Dinosaur Figure",
    ]),
}

PRODUCT_STYLES = (
    "Everyday", "Active", "Classic", "Compact", "Premium",
    "Travel", "Essential", "Smart", "Urban", "Comfort",
)


def generated_products():
    products = []
    for category_index, (category, details) in enumerate(GENERATED_CATALOG.items()):
        emoji, price_floor, price_span, product_types = details
        for type_index, product_type in enumerate(product_types):
            for variant_index, style in enumerate(PRODUCT_STYLES):
                seed = category_index * 977 + type_index * 379 + variant_index * 131
                price = price_floor + seed % price_span
                original_price = price + max(50, price * (12 + seed % 40) // 100)
                rating = round(3.8 + seed % 12 / 10, 1)
                name = f"{style} {product_type} Series {variant_index + 1:02d}"
                description = f"{style} collection · {category} pick · made for everyday use"
                products.append((name, category, price, original_price, emoji, description, rating))
    return products


class ClosingConnection(sqlite3.Connection):
    def __exit__(self, exc_type, exc_value, traceback):
        try:
            return super().__exit__(exc_type, exc_value, traceback)
        finally:
            self.close()


def connect():
    connection = sqlite3.connect(DB_PATH, timeout=10, factory=ClosingConnection)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def password_digest(password, salt=None):
    salt = salt or secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 260_000)
    return salt.hex(), digest.hex()


def init_db():
    admin_email = os.environ.get("SHOP_ADMIN_EMAIL", "").strip().lower()
    admin_password = os.environ.get("SHOP_ADMIN_PASSWORD", "")
    if IS_PRODUCTION:
        if not admin_email or not admin_password:
            raise RuntimeError("Set SHOP_ADMIN_EMAIL and SHOP_ADMIN_PASSWORD before starting in production.")
        if len(admin_password) < 16:
            raise RuntimeError("SHOP_ADMIN_PASSWORD must be at least 16 characters in production.")
    else:
        admin_email = admin_email or "admin@flipkart.local"
        admin_password = admin_password or "FlipkartDemo!2026"

    with connect() as db:
        db.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_salt TEXT NOT NULL,
                password_hash TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'user',
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                price INTEGER NOT NULL CHECK(price >= 0),
                original_price INTEGER NOT NULL CHECK(original_price >= price),
                emoji TEXT NOT NULL DEFAULT '🛍️',
                description TEXT NOT NULL DEFAULT '',
                rating REAL NOT NULL DEFAULT 4.0,
                stock INTEGER NOT NULL DEFAULT 25 CHECK(stock >= 0),
                active INTEGER NOT NULL DEFAULT 1
            );
            CREATE TABLE IF NOT EXISTS cart (
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
                quantity INTEGER NOT NULL CHECK(quantity > 0),
                PRIMARY KEY(user_id, product_id)
            );
            CREATE TABLE IF NOT EXISTS wishlist (
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
                PRIMARY KEY(user_id, product_id)
            );
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id),
                status TEXT NOT NULL DEFAULT 'Confirmed',
                address TEXT NOT NULL,
                payment_method TEXT NOT NULL,
                total INTEGER NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE IF NOT EXISTS order_items (
                order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
                product_id INTEGER NOT NULL REFERENCES products(id),
                product_name TEXT NOT NULL,
                emoji TEXT NOT NULL,
                price INTEGER NOT NULL,
                quantity INTEGER NOT NULL,
                PRIMARY KEY(order_id, product_id)
            );
            """
        )
        products = SEED_PRODUCTS + generated_products()
        db.executemany(
            """INSERT INTO products
               (name, category, price, original_price, emoji, description, rating, stock)
               SELECT ?, ?, ?, ?, ?, ?, ?, 25
               WHERE NOT EXISTS (
                   SELECT 1 FROM products WHERE name = ? AND category = ?
               )""",
            [product + (product[0], product[1]) for product in products],
        )
        if not db.execute("SELECT 1 FROM users WHERE email = ?", (admin_email,)).fetchone():
            salt, digest = password_digest(admin_password)
            db.execute(
                """INSERT INTO users (name, email, password_salt, password_hash, role)
                   VALUES (?, ?, ?, ?, 'admin')""",
                ("Store Admin", admin_email, salt, digest),
            )


def product_dict(row):
    return dict(row)


class StoreHandler(BaseHTTPRequestHandler):
    server_version = "FlipkartDemo/1.0"

    def log_message(self, fmt, *args):
        print("%s - %s" % (self.address_string(), fmt % args))

    def send_json(self, payload, status=HTTPStatus.OK, headers=None):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "same-origin")
        self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data: https://images.unsplash.com; connect-src 'self'; base-uri 'self'; frame-ancestors 'none'")
        if headers:
            for name, value in headers:
                self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            raise ValueError("Invalid request size.")
        if length < 0 or length > 65536:
            raise ValueError("Request is too large.")
        try:
            data = json.loads(self.rfile.read(length) or b"{}")
        except (json.JSONDecodeError, UnicodeDecodeError):
            raise ValueError("Request body must be valid JSON.")
        if not isinstance(data, dict):
            raise ValueError("Request body must be a JSON object.")
        return data

    def session(self):
        jar = SimpleCookie()
        try:
            jar.load(self.headers.get("Cookie", ""))
            morsel = jar.get(COOKIE_NAME)
        except Exception:
            morsel = None
        token = morsel.value if morsel else ""
        with SESSIONS_LOCK:
            current = SESSIONS.get(token)
            if current and current[2] > time.time():
                return token, current[0], current[1]
            SESSIONS.pop(token, None)
        return None, None, None

    def require_user(self, role=None):
        token, user_id, user_role = self.session()
        if user_id is None:
            self.send_json({"error": "Please sign in to continue."}, HTTPStatus.UNAUTHORIZED)
            return None
        if role and user_role != role:
            self.send_json({"error": "Administrator access is required."}, HTTPStatus.FORBIDDEN)
            return None
        return user_id, user_role

    def do_GET(self):
        path = urlparse(self.path)
        if path.path.startswith("/api/"):
            try:
                self.handle_get_api(path.path, parse_qs(path.query))
            except sqlite3.Error:
                self.send_json({"error": "The store database could not complete that request."}, HTTPStatus.INTERNAL_SERVER_ERROR)
            return
        files = {
            "/": ("index.html", "text/html; charset=utf-8"),
            "/index.html": ("index.html", "text/html; charset=utf-8"),
            "/styles.css": ("styles.css", "text/css; charset=utf-8"),
            "/app.js": ("app.js", "text/javascript; charset=utf-8"),
        }
        asset = files.get(path.path)
        if not asset:
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        content = (ROOT / asset[0]).read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", asset[1])
        self.send_header("Content-Length", str(len(content)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data: https://images.unsplash.com; connect-src 'self'; base-uri 'self'; frame-ancestors 'none'")
        self.end_headers()
        self.wfile.write(content)

    def handle_get_api(self, path, query):
        with connect() as db:
            if path == "/api/products":
                sql = "SELECT * FROM products WHERE active = 1"
                params = []
                category = query.get("category", [""])[0].strip()
                search = query.get("q", [""])[0].strip()[:100]
                if category in CATEGORIES:
                    sql += " AND category = ?"
                    params.append(category)
                if search:
                    sql += " AND (name LIKE ? OR category LIKE ? OR description LIKE ?)"
                    needle = "%" + search + "%"
                    params.extend([needle, needle, needle])
                sort = query.get("sort", [""])[0]
                sql += {
                    "price-low": " ORDER BY price ASC",
                    "price-high": " ORDER BY price DESC",
                    "rating": " ORDER BY rating DESC",
                }.get(sort, " ORDER BY id ASC")
                self.send_json({"products": [product_dict(row) for row in db.execute(sql, params)], "categories": CATEGORIES})
                return
            if path == "/api/me":
                _, user_id, _ = self.session()
                if user_id is None:
                    self.send_json({"user": None})
                else:
                    row = db.execute("SELECT id, name, email, role FROM users WHERE id = ?", (user_id,)).fetchone()
                    self.send_json({"user": dict(row) if row else None})
                return
            if path == "/api/state":
                auth = self.require_user()
                if not auth:
                    return
                user_id, _ = auth
                cart = db.execute(
                    """SELECT p.*, c.quantity FROM cart c JOIN products p ON p.id = c.product_id
                       WHERE c.user_id = ? AND p.active = 1 ORDER BY p.id""", (user_id,)
                ).fetchall()
                wishlist = db.execute(
                    """SELECT p.* FROM wishlist w JOIN products p ON p.id = w.product_id
                       WHERE w.user_id = ? AND p.active = 1 ORDER BY p.id""", (user_id,)
                ).fetchall()
                orders = db.execute("SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC", (user_id,)).fetchall()
                self.send_json({
                    "cart": [product_dict(row) for row in cart],
                    "wishlist": [product_dict(row) for row in wishlist],
                    "orders": [dict(row) for row in orders],
                })
                return
            if path == "/api/order":
                auth = self.require_user()
                if not auth:
                    return
                user_id, _ = auth
                order_id = query.get("id", [""])[0]
                order = db.execute("SELECT * FROM orders WHERE id = ? AND user_id = ?", (order_id, user_id)).fetchone()
                if not order:
                    self.send_json({"error": "Order not found."}, HTTPStatus.NOT_FOUND)
                    return
                items = db.execute("SELECT * FROM order_items WHERE order_id = ?", (order_id,)).fetchall()
                self.send_json({"order": dict(order), "items": [dict(item) for item in items]})
                return
            if path == "/api/admin/summary":
                auth = self.require_user("admin")
                if not auth:
                    return
                orders = db.execute(
                    """SELECT o.id, o.status, o.total, o.created_at, u.name AS customer
                       FROM orders o JOIN users u ON u.id = o.user_id ORDER BY o.id DESC"""
                ).fetchall()
                self.send_json({
                    "users": db.execute("SELECT COUNT(*) FROM users WHERE role = 'user'").fetchone()[0],
                    "products": db.execute("SELECT COUNT(*) FROM products WHERE active = 1").fetchone()[0],
                    "orders": len(orders),
                    "revenue": db.execute("SELECT COALESCE(SUM(total), 0) FROM orders").fetchone()[0],
                    "recent_orders": [dict(row) for row in orders[:20]],
                    "products_list": [product_dict(row) for row in db.execute("SELECT * FROM products ORDER BY id DESC")],
                })
                return
        self.send_json({"error": "Not found."}, HTTPStatus.NOT_FOUND)

    def do_POST(self):
        path = urlparse(self.path).path
        try:
            data = self.read_json()
            if path.startswith("/api/"):
                self.handle_post_api(path, data)
            else:
                self.send_json({"error": "Not found."}, HTTPStatus.NOT_FOUND)
        except ValueError as exc:
            self.send_json({"error": str(exc)}, HTTPStatus.BAD_REQUEST)
        except sqlite3.IntegrityError:
            self.send_json({"error": "That item or account could not be saved."}, HTTPStatus.CONFLICT)
        except sqlite3.Error:
            self.send_json({"error": "The store database could not complete that request."}, HTTPStatus.INTERNAL_SERVER_ERROR)

    def handle_post_api(self, path, data):
        with connect() as db:
            if path in ("/api/auth/login", "/api/auth/admin"):
                email = str(data.get("email", "")).strip().lower()[:254]
                password = str(data.get("password", ""))
                expected_role = "admin" if path.endswith("/admin") else "user"
                row = db.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
                valid = False
                if row and len(password) <= 256:
                    _, actual = password_digest(password, bytes.fromhex(row["password_salt"]))
                    valid = hmac.compare_digest(actual, row["password_hash"])
                if not valid or row["role"] != expected_role:
                    self.send_json({"error": "Email or password is incorrect."}, HTTPStatus.UNAUTHORIZED)
                    return
                token = secrets.token_urlsafe(32)
                with SESSIONS_LOCK:
                    SESSIONS[token] = (row["id"], row["role"], time.time() + SESSION_TTL)
                cookie = "%s=%s; Path=/; HttpOnly; SameSite=Strict; Max-Age=%d%s" % (
                    COOKIE_NAME, token, SESSION_TTL, "; Secure" if IS_PRODUCTION else "",
                )
                self.send_json({"user": {"id": row["id"], "name": row["name"], "email": row["email"], "role": row["role"]}}, headers=[("Set-Cookie", cookie)])
                return
            if path == "/api/auth/signup":
                name = str(data.get("name", "")).strip()
                email = str(data.get("email", "")).strip().lower()
                password = str(data.get("password", ""))
                if len(name) < 2 or len(name) > 80:
                    raise ValueError("Name must contain 2 to 80 characters.")
                if len(email) > 254 or "@" not in email or "." not in email.rsplit("@", 1)[-1]:
                    raise ValueError("Enter a valid email address.")
                if len(password) < 8 or len(password) > 256:
                    raise ValueError("Password must contain at least 8 characters.")
                salt, digest = password_digest(password)
                cursor = db.execute(
                    "INSERT INTO users (name, email, password_salt, password_hash) VALUES (?, ?, ?, ?)",
                    (name, email, salt, digest),
                )
                user_id = cursor.lastrowid
                token = secrets.token_urlsafe(32)
                with SESSIONS_LOCK:
                    SESSIONS[token] = (user_id, "user", time.time() + SESSION_TTL)
                cookie = "%s=%s; Path=/; HttpOnly; SameSite=Strict; Max-Age=%d%s" % (
                    COOKIE_NAME, token, SESSION_TTL, "; Secure" if IS_PRODUCTION else "",
                )
                self.send_json({"user": {"id": user_id, "name": name, "email": email, "role": "user"}}, HTTPStatus.CREATED, [("Set-Cookie", cookie)])
                return
            if path == "/api/auth/logout":
                token, _, _ = self.session()
                if token:
                    with SESSIONS_LOCK:
                        SESSIONS.pop(token, None)
                cookie = "%s=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0%s" % (
                    COOKIE_NAME, "; Secure" if IS_PRODUCTION else "",
                )
                self.send_json({"ok": True}, headers=[("Set-Cookie", cookie)])
                return
            if path == "/api/cart":
                auth = self.require_user()
                if not auth:
                    return
                user_id, _ = auth
                product_id = self.to_int(data.get("product_id"), "Product")
                quantity = self.to_int(data.get("quantity"), "Quantity")
                if quantity < 1 or quantity > 99:
                    raise ValueError("Quantity must be between 1 and 99.")
                increment = data.get("increment", False)
                if not isinstance(increment, bool):
                    raise ValueError("Increment must be a boolean.")
                product = db.execute("SELECT stock FROM products WHERE id = ? AND active = 1", (product_id,)).fetchone()
                if not product:
                    self.send_json({"error": "Product not found."}, HTTPStatus.NOT_FOUND)
                    return
                existing = db.execute(
                    "SELECT quantity FROM cart WHERE user_id = ? AND product_id = ?",
                    (user_id, product_id),
                ).fetchone()
                if increment and existing:
                    quantity += existing["quantity"]
                if quantity > 99:
                    raise ValueError("Quantity must be between 1 and 99.")
                if quantity > product["stock"]:
                    raise ValueError("That quantity is not available.")
                db.execute(
                    """INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)
                       ON CONFLICT(user_id, product_id) DO UPDATE SET quantity = excluded.quantity""",
                    (user_id, product_id, quantity),
                )
                self.send_json({"ok": True})
                return
            if path == "/api/wishlist":
                auth = self.require_user()
                if not auth:
                    return
                user_id, _ = auth
                product_id = self.to_int(data.get("product_id"), "Product")
                if not db.execute("SELECT 1 FROM products WHERE id = ? AND active = 1", (product_id,)).fetchone():
                    self.send_json({"error": "Product not found."}, HTTPStatus.NOT_FOUND)
                    return
                exists = db.execute("SELECT 1 FROM wishlist WHERE user_id = ? AND product_id = ?", (user_id, product_id)).fetchone()
                if exists:
                    db.execute("DELETE FROM wishlist WHERE user_id = ? AND product_id = ?", (user_id, product_id))
                    added = False
                else:
                    db.execute("INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)", (user_id, product_id))
                    added = True
                self.send_json({"ok": True, "added": added})
                return
            if path == "/api/orders":
                auth = self.require_user()
                if not auth:
                    return
                user_id, _ = auth
                address = str(data.get("address", "")).strip()
                method = str(data.get("payment_method", ""))
                if len(address) < 10 or len(address) > 300:
                    raise ValueError("Enter a complete delivery address (10 to 300 characters).")
                if method not in ("Cash on delivery", "Demo UPI"):
                    raise ValueError("Select one of the available demo payment methods.")
                buy_now = data.get("product_id") is not None
                if buy_now:
                    product_id = self.to_int(data.get("product_id"), "Product")
                    quantity = self.to_int(data.get("quantity", 1), "Quantity")
                    if quantity < 1:
                        raise ValueError("Quantity must be at least one.")
                    item = db.execute(
                        """SELECT id, name, emoji, price, stock, ? AS quantity
                           FROM products WHERE id = ? AND active = 1""",
                        (quantity, product_id),
                    ).fetchone()
                    if not item:
                        raise ValueError("The selected product is no longer available.")
                    items = [item]
                else:
                    items = db.execute(
                        """SELECT p.id, p.name, p.emoji, p.price, p.stock, c.quantity
                           FROM cart c JOIN products p ON p.id = c.product_id
                           WHERE c.user_id = ? AND p.active = 1""", (user_id,)
                    ).fetchall()
                if not items:
                    raise ValueError("Your cart is empty.")
                if any(item["quantity"] > item["stock"] for item in items):
                    raise ValueError("One or more items are no longer available in that quantity.")
                total = sum(item["price"] * item["quantity"] for item in items)
                cursor = db.execute(
                    "INSERT INTO orders (user_id, address, payment_method, total) VALUES (?, ?, ?, ?)",
                    (user_id, address, method, total),
                )
                order_id = cursor.lastrowid
                db.executemany(
                    """INSERT INTO order_items (order_id, product_id, product_name, emoji, price, quantity)
                       VALUES (?, ?, ?, ?, ?, ?)""",
                    [(order_id, item["id"], item["name"], item["emoji"], item["price"], item["quantity"]) for item in items],
                )
                for item in items:
                    db.execute("UPDATE products SET stock = stock - ? WHERE id = ?", (item["quantity"], item["id"]))
                if not buy_now:
                    db.execute("DELETE FROM cart WHERE user_id = ?", (user_id,))
                self.send_json({"ok": True, "order_id": order_id}, HTTPStatus.CREATED)
                return
            if path == "/api/admin/products":
                auth = self.require_user("admin")
                if not auth:
                    return
                product = self.validate_product(data)
                cursor = db.execute(
                    """INSERT INTO products
                       (name, category, price, original_price, emoji, description, rating, stock)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?)""", product
                )
                self.send_json({"ok": True, "id": cursor.lastrowid}, HTTPStatus.CREATED)
                return
            if path == "/api/admin/order-status":
                auth = self.require_user("admin")
                if not auth:
                    return
                order_id = self.to_int(data.get("order_id"), "Order")
                status = str(data.get("status", ""))
                if status not in ("Confirmed", "Packed", "Shipped", "Delivered", "Cancelled"):
                    raise ValueError("Choose a valid order status.")
                cursor = db.execute("UPDATE orders SET status = ? WHERE id = ?", (status, order_id))
                if cursor.rowcount == 0:
                    self.send_json({"error": "Order not found."}, HTTPStatus.NOT_FOUND)
                    return
                self.send_json({"ok": True})
                return
        self.send_json({"error": "Not found."}, HTTPStatus.NOT_FOUND)

    @staticmethod
    def to_int(value, label):
        try:
            number = int(value)
        except (TypeError, ValueError):
            raise ValueError("%s must be a whole number." % label)
        return number

    @staticmethod
    def validate_product(data):
        name = str(data.get("name", "")).strip()
        category = str(data.get("category", "")).strip()
        emoji = str(data.get("emoji", "🛍️")).strip()[:8]
        description = str(data.get("description", "")).strip()[:400]
        price = StoreHandler.to_int(data.get("price"), "Price")
        original = StoreHandler.to_int(data.get("original_price"), "Original price")
        stock = StoreHandler.to_int(data.get("stock", 0), "Stock")
        if not name or len(name) > 100:
            raise ValueError("Product name is required and must be at most 100 characters.")
        if category not in CATEGORIES:
            raise ValueError("Choose a category from the store categories.")
        if price < 0 or original < price or original > 10_000_000:
            raise ValueError("Enter a valid price and original price.")
        if stock < 0 or stock > 1_000_000:
            raise ValueError("Enter a valid stock quantity.")
        return (name, category, price, original, emoji or "🛍️", description, 4.0, stock)

    def do_PATCH(self):
        path = urlparse(self.path).path
        try:
            data = self.read_json()
            if path != "/api/admin/products":
                self.send_json({"error": "Not found."}, HTTPStatus.NOT_FOUND)
                return
            auth = self.require_user("admin")
            if not auth:
                return
            product_id = self.to_int(data.get("id"), "Product")
            fields = self.validate_product(data)
            with connect() as db:
                cursor = db.execute(
                    """UPDATE products SET name=?, category=?, price=?, original_price=?,
                       emoji=?, description=?, rating=?, stock=? WHERE id=?""",
                    fields + (product_id,),
                )
                if cursor.rowcount == 0:
                    self.send_json({"error": "Product not found."}, HTTPStatus.NOT_FOUND)
                    return
            self.send_json({"ok": True})
        except ValueError as exc:
            self.send_json({"error": str(exc)}, HTTPStatus.BAD_REQUEST)
        except sqlite3.Error:
            self.send_json({"error": "The store database could not complete that request."}, HTTPStatus.INTERNAL_SERVER_ERROR)

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/cart":
            auth = self.require_user()
            if not auth:
                return
            product_id = parse_qs(parsed.query).get("id", [""])[0]
            try:
                product_id = self.to_int(product_id, "Product")
                with connect() as db:
                    db.execute("DELETE FROM cart WHERE user_id = ? AND product_id = ?", (auth[0], product_id))
                self.send_json({"ok": True})
            except ValueError as exc:
                self.send_json({"error": str(exc)}, HTTPStatus.BAD_REQUEST)
            return
        if parsed.path == "/api/admin/products":
            auth = self.require_user("admin")
            if not auth:
                return
            product_id = parse_qs(parsed.query).get("id", [""])[0]
            try:
                product_id = self.to_int(product_id, "Product")
                with connect() as db:
                    cursor = db.execute("UPDATE products SET active = 0 WHERE id = ?", (product_id,))
                    if cursor.rowcount == 0:
                        self.send_json({"error": "Product not found."}, HTTPStatus.NOT_FOUND)
                        return
                self.send_json({"ok": True})
            except ValueError as exc:
                self.send_json({"error": str(exc)}, HTTPStatus.BAD_REQUEST)
            return
        self.send_json({"error": "Not found."}, HTTPStatus.NOT_FOUND)


def main():
    init_db()
    server = ThreadingHTTPServer((HOST, PORT), StoreHandler)
    print("Flipkart demo is listening on %s:%d" % (HOST, PORT))
    address = "http://%s:%d" % (HOST, PORT)
    if os.environ.get("SHOP_OPEN_BROWSER") == "1" and not IS_PRODUCTION:
        threading.Timer(1, webbrowser.open, args=(address,)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping Flipkart demo...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
