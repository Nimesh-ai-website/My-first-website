# Flipkart shopping demo

An unofficial, original-branded local shopping demo with a responsive storefront, product search, categories, accounts, cart, wishlist, simulated checkout, order tracking, an admin dashboard, a Value 365 deals page, and a travel-inspiration page with searchable destinations. It is not affiliated with Flipkart and does not use Flipkart logos or product artwork.

Checkout is simulated. The app does not collect payment details or process real payments.

## Easiest way to run on Windows

1. Make sure Python 3 is installed.
2. Double-click `start.bat` in this folder.
3. Keep the terminal window open. The browser will open `http://127.0.0.1:8000`.
4. Press `Ctrl+C` in the terminal to stop the app.

Do not open `index.html` directly. The shopping app needs its local Python server for the product catalog, accounts, cart, orders and admin panel.

## Run from PowerShell

From this folder (`AI PROJECT/flipkart.clone`), run:

```powershell
py -3 server.py
```

If the Python launcher is unavailable, run `python server.py` instead. Then visit [http://127.0.0.1:8000](http://127.0.0.1:8000).

The app uses Python's standard library only. It creates `shop.db` in this folder on first start; that file keeps local demo accounts, products and orders.

## Demo administrator

- Email: `admin@flipkart.local`
- Password: `FlipkartDemo!2026`

These default credentials are for local evaluation only. Never reuse them on a public deployment or enter real payment or personal information.

## Deploy online with Render

This app needs its Python server; VS Code Live Server cannot run its API or SQLite database. A Render Blueprint is included in `render.yaml`.

1. Push this folder (`flipkart.clone`) to a GitHub repository. The local `shop.db` is excluded; Render creates and seeds its own database.
2. In Render, create a **Blueprint** from that repository and choose `render.yaml`.
3. When prompted, set `SHOP_ADMIN_EMAIL` and a unique `SHOP_ADMIN_PASSWORD` of at least 16 characters. Never use the local demo password for a public site.
4. Deploy, then open the `onrender.com` URL shown by Render.

The Blueprint uses a paid web-service plan and a persistent disk so accounts, products, and orders survive restarts. Do not enter real payment or personal information; checkout is only simulated.

## Shopping flows

1. Browse, search and filter 1,035 sample products across 10 categories. The catalog includes 1,000 generated demo products and loads listings in pages. Real product-category photos load from Unsplash; emoji fallbacks appear when photos cannot load. Winter Smart Picks rotates through 150 products every three seconds, with previous/next controls. Store controls use original SVG icons, voice search is available in supported browsers, and the winter background has a subtle falling-snow animation that respects reduced-motion settings.
2. Create an account, add products to the cart, or use **Buy now** to check out a single product.
3. Enter a demo delivery address and place a cash-on-delivery or simulated UPI order.
4. View and track orders from **Account → My orders**.
5. Open **Become a seller** and sign in as the admin to manage products and order status.
6. Open **Play** to browse the product reels vertically; swipe, scroll, or use the next-reel button to move between picks.
7. Open **Value 365** for deal shelves built from the sample product catalog.
8. Open **Travel** for sample travel categories and searchable destination ideas. It does not provide live fares, hotel availability, or bookings.
