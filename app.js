const app = document.querySelector("#app");
const modalRoot = document.querySelector("#modal-root");
const categoryNav = document.querySelector("#category-nav");
const money = value => `₹${Number(value || 0).toLocaleString("en-IN")}`;
const heroPickLimit = 150;
const icons = { Mobiles: "phone", Electronics: "headphones", Fashion: "shirt", Home: "home", Appliances: "plug", Beauty: "bottle", Grocery: "basket", Sports: "dumbbell", Books: "book", Toys: "blocks" };
const iconShapes = {
  tag: '<path d="M20.5 13.5 13.5 20.5a2 2 0 0 1-2.8 0L3 12.8V3h9.8l7.7 7.7a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1"/>',
  plane: '<path d="M22 2 9.5 14.5M22 2l-7.9 20-4.6-8.8L1 8.6 22 2Z"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
  heart: '<path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z"/>',
  cart: '<path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
  microphone: '<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M9 21.5h6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z"/>',
  play: '<path d="m8 5 11 7-11 7V5Z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
  phone: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M10 5h4M11 18.5h2"/>',
  headphones: '<path d="M3 13v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="12" width="4" height="7" rx="1.5"/><rect x="17" y="12" width="4" height="7" rx="1.5"/>',
  shirt: '<path d="m8 4 4 2 4-2 5 3-2.5 4-2.5-1v11H8V10l-2.5 1L3 7l5-3Z"/>',
  plug: '<path d="M8 3v5M16 3v5M6 8h12v3a6 6 0 0 1-6 6v4M9 21h6"/>',
  bottle: '<path d="M9 3h6v3l2 2v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2-2V3Z"/><path d="M9 11h6M10 3h4"/>',
  basket: '<path d="m3 10 2 10h14l2-10H3Z"/><path d="m8 10 4-7 4 7M8 13l1 4M12 13v4M16 13l-1 4"/>',
  dumbbell: '<path d="M6 9v6M3 10v4M18 9v6M21 10v4M6 12h12"/>',
  book: '<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4Z"/><path d="M4 17a3 3 0 0 1 3-3h12M8 8h7"/>',
  blocks: '<rect x="3" y="12" width="8" height="8" rx="1"/><rect x="13" y="4" width="8" height="8" rx="1"/><rect x="13" y="14" width="8" height="6" rx="1"/>',
  package: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/>',
  star: '<path d="m12 2.5 2.9 6 6.6 1-4.8 4.7 1.1 6.7-5.8-3.2-5.8 3.2 1.1-6.7-4.8-4.7 6.6-1 2.9-6Z"/>',
  flame: '<path d="M12 22a7 7 0 0 0 7-7c0-3.8-2.7-6.7-6.2-11-.2 3.2-1.2 4.7-3.3 6.4C8.6 6.7 7.7 5.4 7.7 5.4 7.4 9.3 5 11.6 5 15a7 7 0 0 0 7 7Z"/><path d="M12 22a3.4 3.4 0 0 0 3.4-3.4c0-1.8-1.2-3.2-3.4-5.5-.3 1.8-3.4 3.1-3.4 5.5A3.4 3.4 0 0 0 12 22Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  arrow: '<path d="M4 12h16M13 5l7 7-7 7"/>',
};
function svgIcon(name, className = "ui-icon") {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconShapes[name] || iconShapes.bag}</svg>`;
}
function renderStaticIcons() {
  document.querySelectorAll("[data-icon]").forEach(node => {
    node.innerHTML = svgIcon(node.dataset.icon);
  });
}
const productPhotos = {
  Mobiles: ["photo-1511707171634-5f897ff02aa9", "photo-1598327105666-5b89351aff97", "photo-1512499617640-c74ae3a79d37"],
  Electronics: ["photo-1505740420928-5e560c06d30e", "photo-1496181133206-80ce9b88a853", "photo-1593359677879-a4bb92f829d1"],
  Fashion: ["photo-1521572163474-6864f9cf17ab", "photo-1542291026-7eec264c27ff", "photo-1553062407-98eeb64c6a62"],
  Home: ["photo-1600210492486-724fe5c67fb0", "photo-1616486338812-3dadae4b4ace", "photo-1600607687939-ce8a6c25118c"],
  Appliances: ["photo-1556911220-bff31c812dba", "photo-1570222094114-d054a817e56b", "photo-1585515320310-259814833e62"],
  Beauty: ["photo-1608248543803-ba4f8c70ae0b", "photo-1596462502278-27bfdc403348", "photo-1601049541289-9b1b7bbbfe19"],
  Grocery: ["photo-1542838132-92c53300491e", "photo-1547592180-85f173990554", "photo-1540420773420-3366772f4999"],
  Sports: ["photo-1517836357463-d25dfeac3438", "photo-1461896836934-ffe607ba8211", "photo-1531415074968-036ba1b575da"],
  Books: ["photo-1544947950-fa07a98d237f", "photo-1512820790803-83ca734da794", "photo-1519682337058-a94d519337bc"],
  Toys: ["photo-1558060370-d644479cb6f7", "photo-1599623560574-39d485900c95"],
};
const navOrder = ["Fashion", "Mobiles", "Electronics", "Beauty", "Home", "Appliances", "Sports", "Books", "Grocery", "Toys"];
const defaultLocation = "Bhoji, Badrao, Jiyanpur, Azamgarh";
const travelDestinations = [
  { name: "Goa", detail: "Beaches · coastal escapes", photo: "photo-1512343879784-a960bf40e7f2" },
  { name: "Jaipur", detail: "Heritage · city stays", photo: "photo-1599661046827-dacff0c0f09a" },
  { name: "Manali", detail: "Mountains · slow weekends", photo: "photo-1626621341517-bbf3d9990a23" },
  { name: "Udaipur", detail: "Lakes · heritage walks", photo: "photo-1590050752117-238cb0fb12b1" },
  { name: "Kochi", detail: "Coast · culture", photo: "photo-1500530855697-b586d89ba3ee" },
  { name: "Rishikesh", detail: "River · outdoor breaks", photo: "photo-1605649487212-47bdab064df7" },
];
const state = {
  products: [], categories: [], user: null, cart: [], wishlist: [], orders: [],
  page: "home", category: "", query: "", sort: "", catalogPage: 1, productId: null, heroIndex: 0,
  buyNowProductId: null,
  order: null, admin: null, authMode: "login", authRole: "user", authNext: null,
  location: localStorage.getItem("flipkartDeliveryLocation") || defaultLocation,
};
let toastTimer;
let heroTimer = null;

async function api(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options,
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Cannot connect to the local store. Double-click start.bat and keep its terminal window open.");
    }
    throw error;
  }
  let body = {};
  try { body = await response.json(); } catch { throw new Error("The server returned an unreadable response."); }
  if (!response.ok) throw new Error(body.error || `Request failed (${response.status}).`);
  return body;
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function toast(message) {
  const node = document.querySelector("#toast");
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove("show"), 2800);
}

async function refreshUser() {
  const data = await api("/api/me");
  state.user = data.user;
  updateHeader();
  if (state.user && state.user.role === "user") await refreshState();
  else {
    state.cart = [];
    state.wishlist = [];
    state.orders = [];
  }
}

async function refreshState() {
  if (!state.user || state.user.role !== "user") return;
  const data = await api("/api/state");
  state.cart = data.cart;
  state.wishlist = data.wishlist;
  state.orders = data.orders;
  updateHeader();
}

function updateHeader() {
  const locationText = document.querySelector("#delivery-location-text");
  if (locationText) locationText.textContent = state.location;
  const accountAction = document.querySelector("#account-action");
  if (accountAction) accountAction.textContent = state.user ? `Hi, ${state.user.name.split(" ")[0]}` : "Sign in";
  const cartCount = document.querySelector("#cart-count");
  const nextCartCount = state.cart.reduce((n, item) => n + item.quantity, 0);
  if (cartCount) {
    const previousCartCount = Number(cartCount.textContent);
    cartCount.textContent = nextCartCount;
    if (nextCartCount > previousCartCount) {
      cartCount.classList.remove("count-pop");
      void cartCount.offsetWidth;
      cartCount.classList.add("count-pop");
    }
  }
  const wishCount = document.querySelector("#wish-count");
  if (wishCount) wishCount.textContent = state.wishlist.length;
  const categoryButtons = navOrder.map(name => {
    const category = name;
    if (!state.categories.includes(category)) return "";
    return `<button class="category-link" data-category="${esc(category)}"><span class="category-icon">${svgIcon(icons[category] || "bag")}</span><span>${esc(name)}</span></button>`;
  }).join("");
  categoryNav.innerHTML = `<button class="category-link" data-page="home"><span class="category-icon">${svgIcon("bag")}</span><span>For You</span></button>${categoryButtons}`;
}

function productPhoto(product) {
  const photos = productPhotos[product.category] || productPhotos.Electronics;
  const photo = photos[Number(product.id) % photos.length];
  return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=640&q=80`;
}

function productCard(product) {
  const discount = product.original_price ? Math.round((1 - product.price / product.original_price) * 100) : 0;
  const saved = state.wishlist.some(item => item.id === product.id);
  return `<article class="product-card">
    <button class="product-art" data-product="${product.id}" aria-label="View ${esc(product.name)}"><img class="product-photo" src="${productPhoto(product)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"><span class="product-emoji" aria-hidden="true">${esc(product.emoji)}</span></button>
    <div class="product-info">
      <button class="product-title" data-product="${product.id}">${esc(product.name)}</button>
      <span class="rating">${svgIcon("star", "ui-icon rating-star")} ${Number(product.rating).toFixed(1)}</span>
      <div class="price-line"><span class="price">${money(product.price)}</span><span class="old-price">${money(product.original_price)}</span><span class="discount">${discount}% off</span></div>
      <div class="card-actions"><button class="add-button" data-add="${product.id}">Add to cart</button><button class="buy-now-button" data-buy="${product.id}">Buy now</button><button class="save-button" data-wish="${product.id}" aria-label="${saved ? "Remove from wishlist" : "Save to wishlist"}" aria-pressed="${saved}">${svgIcon("heart", saved ? "ui-icon saved-icon" : "ui-icon")}</button></div>
    </div>
  </article>`;
}

function productGrid(products) {
  return products.length ? `<div class="product-grid">${products.map(productCard).join("")}</div>` : `<div class="page-card empty"><div class="empty-emoji">🔎</div><h2>No products found</h2><p>Try a different search or category.</p><button class="primary-button" data-page="home">Back to home</button></div>`;
}

function section(title, content, action = "") {
  return `<section><div class="section-heading"><div><h2>${esc(title)}</h2></div>${action}</div>${content}</section>`;
}

function heroSlideMarkup(product, index, total) {
  return `<div class="hero hero-slide winter-banner active" aria-hidden="false">
    <div class="hero-copy"><span class="eyebrow">WINTER SMART PICKS</span><h1>${esc(product.name)}</h1><p class="hero-price">${money(product.price)}</p><p>${esc(product.description)}</p><button class="primary-button" data-product="${product.id}">Shop this pick</button></div>
    <div class="hero-media"><img class="product-photo" src="${productPhoto(product)}" alt="" loading="eager" decoding="async" referrerpolicy="no-referrer"><span class="product-emoji" aria-hidden="true">${esc(product.emoji)}</span></div>
    <span class="ad-label">AD</span>
    <span class="hero-product-position">${index + 1} / ${total}</span>
  </div>`;
}

function pageHome() {
  const interests = [
    state.products.find(product => product.name.includes("Laptop")),
    state.products.find(product => product.name.includes("Headphones")),
    state.products.find(product => product.category === "Fashion"),
  ].filter(Boolean);
  const heroProducts = state.products.slice(0, heroPickLimit);
  state.heroIndex %= Math.max(1, heroProducts.length);
  const featured = state.products.slice(0, 12);
  const popular = state.products.slice(12, 24);
  return `<section class="home-promo">
      <div class="hero-rotation">
        <div class="hero-carousel" aria-label="Winter Smart Picks" aria-live="off">${heroProducts.length ? heroSlideMarkup(heroProducts[state.heroIndex], state.heroIndex, heroProducts.length) : `<div class="hero hero-slide active"><div class="hero-copy"><span class="eyebrow">WINTER SMART PICKS</span><h1>Fresh picks are loading</h1></div></div>`}</div>
        <div class="carousel-controls"><div class="carousel-status"><span data-hero-count>${heroProducts.length ? `${state.heroIndex + 1} / ${heroProducts.length} picks` : "0 picks"}</span><progress class="carousel-progress" aria-label="Featured product progress" max="${Math.max(1, heroProducts.length)}" value="${heroProducts.length ? state.heroIndex + 1 : 0}"></progress></div>
          <div class="carousel-arrows"><button type="button" data-hero-step="-1" aria-label="Previous featured product">${svgIcon("chevron", "ui-icon rotate-up")}</button><button type="button" data-hero-step="1" aria-label="Next featured product">${svgIcon("chevron")}</button></div>
        </div>
      </div>
    </section>
    <section class="recently-viewed winter-sky">
      <h2>Still looking for these?</h2>
      <div class="interest-list">${interests.map(product => `<button class="interest-card" data-product="${product.id}"><span class="interest-art"><img class="product-photo" src="${productPhoto(product)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span><span class="interest-name">${esc(product.name)}</span><span class="interest-caption">${esc(product.category)} deals</span></button>`).join("")}</div>
    </section>
    <section class="home-suggestions">${section("Suggested For You", productGrid(featured), `<button class="link-button" data-page="categories">See all →</button>`)}</section>
    ${popular.length ? `<section class="home-suggestions popular-products">${section("Popular right now", productGrid(popular), `<button class="link-button" data-page="offers">Shop deals →</button>`)}</section>` : ""}
    <aside class="floating-deal"><button class="floating-close" data-action="close-floating" aria-label="Close offer">${svgIcon("close")}</button><button class="floating-deal-content" data-page="offers"><span class="live-tag">● LIVE</span><span class="floating-emoji">${svgIcon("flame", "ui-icon flame-icon")}</span><strong>Extra<br>5% off</strong><span>Winter deals</span></button></aside>`;
}

function pagePlay() {
  const reels = state.products.slice(0, 12);
  return `<section class="play-page">
    <div class="play-heading"><div><span class="eyebrow">FLIPKART PLAY</span><h1>Shop the reels</h1><p class="muted">Scroll or swipe up to discover the next pick.</p></div><span class="play-count">${reels.length} picks</span></div>
    ${reels.length ? `<div class="reels-feed" aria-label="Scrollable product reels" tabindex="0">${reels.map((product, index) => {
      const discount = product.original_price ? Math.round((1 - product.price / product.original_price) * 100) : 0;
      return `<article class="reel-slide" aria-label="Reel ${index + 1}: ${esc(product.name)}">
        <img class="product-photo" src="${productPhoto(product)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        <span class="product-emoji" aria-hidden="true">${esc(product.emoji)}</span>
        <div class="reel-vignette"></div>
        <div class="reel-topline"><span class="reel-brand"><span class="brand-mark">F</span> Flipkart Play</span><span>${index + 1} / ${reels.length}</span></div>
        <div class="reel-copy"><span class="reel-category">${esc(product.category)}</span><h2><button class="reel-title" data-product="${product.id}">${esc(product.name)}</button></h2><span class="rating">${svgIcon("star", "ui-icon rating-star")} ${Number(product.rating).toFixed(1)}</span><p>${esc(product.description)}</p><div class="reel-price"><strong>${money(product.price)}</strong><span class="old-price">${money(product.original_price)}</span><span class="discount">${discount}% off</span></div><div class="reel-actions"><button class="add-button" data-add="${product.id}">Add to cart</button><button class="buy-now-button" data-buy="${product.id}">Buy now</button></div></div>
        ${index < reels.length - 1 ? `<button class="reel-next" data-reel-next aria-label="Scroll to next reel">${svgIcon("chevron")}</button>` : ""}
      </article>`;
    }).join("")}</div>` : `<div class="page-card empty"><h2>Reels are loading</h2><p>Try again once the product catalog is available.</p><button class="primary-button" data-action="retry">Retry</button></div>`}
  </section>`;
}

function pageListing() {
  const filtered = state.products.filter(product => {
    const categoryMatches = !state.category || product.category === state.category;
    const queryMatches = !state.query || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(state.query.toLowerCase());
    const offerMatches = state.page !== "offers" || product.original_price > product.price;
    return categoryMatches && queryMatches && offerMatches;
  });
  if (state.sort === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (state.sort === "price-high") filtered.sort((a, b) => b.price - a.price);
  if (state.sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  const heading = state.page === "offers" ? "Offers & deals" : (state.category || (state.query ? `Results for “${state.query}”` : "All products"));
  const pageSize = 24;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  state.catalogPage = Math.min(state.catalogPage, pageCount);
  const start = (state.catalogPage - 1) * pageSize;
  const visibleProducts = filtered.slice(start, start + pageSize);
  const pagination = pageCount > 1 ? `<nav class="pagination" aria-label="Product pages"><button class="link-button" data-catalog-page="${state.catalogPage - 1}" ${state.catalogPage === 1 ? "disabled" : ""}>Previous</button><span>Page ${state.catalogPage} of ${pageCount}</span><button class="link-button" data-catalog-page="${state.catalogPage + 1}" ${state.catalogPage === pageCount ? "disabled" : ""}>Next</button></nav>` : "";
  return `<div class="page-card"><h1 class="page-title">${esc(heading)}</h1><div class="toolbar"><span>${filtered.length} products to explore</span><label>Sort by <select id="sort-select"><option value="">Recommended</option><option value="price-low" ${state.sort === "price-low" ? "selected" : ""}>Price: low to high</option><option value="price-high" ${state.sort === "price-high" ? "selected" : ""}>Price: high to low</option><option value="rating" ${state.sort === "rating" ? "selected" : ""}>Top rated</option></select></label></div>${productGrid(visibleProducts)}${pagination}</div>`;
}

function offerDiscount(product) {
  return product.original_price > product.price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : 0;
}

function offerCard(product) {
  const discount = offerDiscount(product);
  return `<article class="offer-card">
    <button class="offer-card-art" data-product="${product.id}" aria-label="View ${esc(product.name)}">
      <img class="product-photo" src="${productPhoto(product)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">
      <span class="product-emoji" aria-hidden="true">${esc(product.emoji)}</span>
      <span class="offer-discount">${discount}% OFF</span>
    </button>
    <div class="offer-card-info">
      <span class="offer-category">${esc(product.category)}</span>
      <button class="offer-title" data-product="${product.id}">${esc(product.name)}</button>
      <div class="offer-price"><strong>${money(product.price)}</strong><span class="old-price">${money(product.original_price)}</span></div>
      <button class="offer-link" data-product="${product.id}">View deal ${svgIcon("arrow")}</button>
    </div>
  </article>`;
}

function offerShelf(id, title, description, products, tone) {
  if (!products.length) return "";
  return `<section class="deal-shelf ${tone}" id="${id}">
    <div class="deal-shelf-heading">
      <div><span class="deal-shelf-kicker">VALUE 365 FINDS</span><h2>${esc(title)}</h2><p>${esc(description)}</p></div>
      <span class="deal-shelf-count">${products.length} picks</span>
    </div>
    <div class="deal-rail" aria-label="${esc(title)}">${products.map(offerCard).join("")}</div>
  </section>`;
}

function pageOffers() {
  const deals = state.products
    .filter(product => offerDiscount(product) > 0)
    .sort((a, b) => offerDiscount(b) - offerDiscount(a) || a.price - b.price);
  const topDeals = deals.slice(0, 10);
  const feature = topDeals[0] || state.products[0];
  const grocery = deals.filter(product => product.category === "Grocery").slice(0, 10);
  const fashion = deals.filter(product => product.category === "Fashion" && product.price <= 1499).slice(0, 10);
  const homeAndTech = deals.filter(product => ["Home", "Appliances", "Electronics", "Mobiles"].includes(product.category)).slice(0, 10);
  const budget = deals.filter(product => product.price <= 999).slice(10, 20);

  return `<div class="value365-page">
    <section class="value-hero">
      <div class="value-hero-copy">
        <span class="value365-mark"><span>VALUE</span><strong>365</strong></span>
        <span class="value-hero-kicker">GOOD DEALS, ALL YEAR LONG</span>
        <h1>Big value.<br>Every single day.</h1>
        <p>Fresh finds across fashion, groceries, home and more.</p>
        <a class="value-hero-button" href="#today-top-deals">Explore today's deals <span aria-hidden="true">↓</span></a>
        <span class="value-hero-note">${state.products.length.toLocaleString("en-IN")} picks from ${state.categories.length} categories</span>
      </div>
      <div class="value-hero-art">
        <span class="value-spark value-spark-one" aria-hidden="true">✦</span>
        <span class="value-spark value-spark-two" aria-hidden="true">✧</span>
        ${feature ? `<button class="value-feature-product" data-product="${feature.id}" aria-label="View today's featured deal: ${esc(feature.name)}">
          <img class="product-photo" src="${productPhoto(feature)}" alt="" loading="eager" decoding="async" referrerpolicy="no-referrer">
          <span class="product-emoji" aria-hidden="true">${esc(feature.emoji)}</span>
          <span class="value-feature-label">TODAY'S PICK</span>
          <span class="value-feature-name">${esc(feature.name)}</span>
          <span class="value-feature-price">${money(feature.price)} <del>${money(feature.original_price)}</del></span>
        </button>` : ""}
        <span class="value-roundel" aria-hidden="true">GOOD<br>FINDS<br><strong>365</strong></span>
      </div>
    </section>
    <nav class="deal-jumps" aria-label="Jump to Value 365 deals">
      <a href="#today-top-deals">Today's top 10</a>
      <a href="#grocery-deals">Grocery</a>
      <a href="#fashion-deals">Fashion</a>
      <a href="#home-tech-deals">Home & electronics</a>
      <a href="#under-999">Under ₹999</a>
    </nav>
    ${offerShelf("today-top-deals", "Today's Top 10", "The biggest savings from today's product picks.", topDeals, "deal-shelf-top")}
    ${offerShelf("grocery-deals", "Deals on Grocery", "Everyday pantry favourites at lower prices.", grocery, "deal-shelf-grocery")}
    ${offerShelf("fashion-deals", "Style finds under ₹1,499", "Easy everyday picks for your wardrobe.", fashion, "deal-shelf-style")}
    ${offerShelf("home-tech-deals", "Home & electronics", "Useful upgrades and little home comforts.", homeAndTech, "deal-shelf-tech")}
    ${offerShelf("under-999", "Good finds under ₹999", "More value picks for your everyday list.", budget, "deal-shelf-budget")}
    <section class="value-more">
      <div><span class="deal-shelf-kicker">STILL EXPLORING?</span><h2>There is more to discover.</h2><p>Browse the full collection and find a deal that feels right.</p></div>
      <button class="primary-button" data-page="categories">Browse all products ${svgIcon("arrow")}</button>
    </section>
  </div>`;
}

function travelPhoto(photo) {
  return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=720&q=80`;
}

function travelDestinationCards(destinations = travelDestinations) {
  return destinations.length
    ? destinations.map(destination => `<button class="travel-destination-card" type="button" data-travel-city="${esc(destination.name)}">
        <img src="${travelPhoto(destination.photo)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        <span class="travel-destination-shade"></span>
        <span class="travel-destination-copy"><strong>${esc(destination.name)}</strong><span>${esc(destination.detail)}</span></span>
        <span class="travel-destination-arrow" aria-hidden="true">→</span>
      </button>`).join("")
    : `<p class="travel-empty">No matching ideas yet. Try Goa, Jaipur, Manali, Udaipur, Kochi or Rishikesh.</p>`;
}

function pageTravel() {
  const travelOptions = [
    ["Hotels", "Stays for a city break or a quiet escape", "photo-1566073771259-6a8506099945"],
    ["Flights", "Explore routes and plan your next take-off", "photo-1436491865332-7a61a109cc05"],
    ["Buses", "Road trips and overnight journey ideas", "photo-1570125909232-eb263c188f7e"],
    ["Trains", "See the country at a slower pace", "photo-1474487548417-781cb71495f3"],
    ["Holiday packages", "Put a whole getaway together", "photo-1500530855697-b586d89ba3ee"],
  ];

  return `<div class="travel-page">
    <section class="travel-welcome">
      <div><span class="travel-kicker">TRAVEL IDEAS</span><h1>Where to next?</h1><p>Find inspiration for your next little escape.</p></div>
      <span class="travel-welcome-icon" aria-hidden="true">${svgIcon("plane")}</span>
    </section>
    <form class="travel-search" id="travel-search-form">
      <label for="travel-destination">Explore a destination</label>
      <div><span>${svgIcon("search")}</span><input id="travel-destination" name="destination" type="search" placeholder="Try Goa, Jaipur or Manali" autocomplete="off"><button class="travel-search-button" type="submit">Find ideas</button></div>
      <p id="travel-search-status" aria-live="polite">Browse destination inspiration below. Travel availability is not live.</p>
    </form>
    <section class="travel-options" aria-label="Travel options">
      ${travelOptions.map(([name, detail, photo]) => `<button class="travel-option-card" type="button" data-action="travel-demo">
        <img src="${travelPhoto(photo)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        <span class="travel-option-shade"></span>
        <span class="travel-option-copy"><strong>${esc(name)}</strong><span>${esc(detail)}</span><span class="travel-option-link">Explore ideas <span aria-hidden="true">→</span></span></span>
      </button>`).join("")}
    </section>
    <button class="travel-trips" type="button" data-action="travel-trips">
      <span class="travel-trips-icon" aria-hidden="true">✈</span>
      <span><strong>My trips</strong><small>Keep your travel plans together</small></span>
      <span class="travel-trips-arrow" aria-hidden="true">→</span>
    </button>
    <section class="travel-promo">
      <div><span class="travel-kicker">A LITTLE PREP GOES A LONG WAY</span><h2>Make room for the journey.</h2><p>Pick a destination, compare your dates, and check the details before booking with a travel provider.</p><a href="#travel-inspiration">Get inspired <span aria-hidden="true">↓</span></a></div>
      <span class="travel-promo-plane" aria-hidden="true">${svgIcon("plane")}</span>
    </section>
    <section class="travel-destinations" id="travel-inspiration">
      <div class="travel-section-heading"><div><span class="travel-kicker">A FEW PLACES TO START</span><h2>Popular trip ideas</h2></div><span>6 destinations</span></div>
      <div class="travel-destination-grid" id="travel-destination-results">${travelDestinationCards()}</div>
    </section>
    <section class="travel-note"><strong>Travel demo</strong><span>These are inspiration cards only. Live fares, hotel inventory, payments and bookings are not connected.</span></section>
  </div>`;
}

function pageProduct() {
  const product = state.products.find(item => item.id === state.productId);
  if (!product) return pageNotFound();
  const saved = state.wishlist.some(item => item.id === product.id);
  return `<div class="page-card"><button class="link-button" data-page="categories">← Back to shopping</button><div class="product-detail product-detail-spaced">
    <div class="detail-art"><img class="product-photo" src="${productPhoto(product)}" alt="" decoding="async" referrerpolicy="no-referrer"><span class="product-emoji" aria-hidden="true">${esc(product.emoji)}</span></div><div class="detail-copy"><span class="eyebrow">${esc(product.category)}</span><h1>${esc(product.name)}</h1><span class="rating">${svgIcon("star", "ui-icon rating-star")} ${Number(product.rating).toFixed(1)} rating</span>
    <div class="detail-price"><strong>${money(product.price)}</strong> <span class="old-price">${money(product.original_price)}</span> <span class="discount">${Math.round((1 - product.price / product.original_price) * 100)}% off</span></div>
    <p>${esc(product.description)}</p><p>✓ In stock (${product.stock} available)<br>✓ Secure demo checkout<br>✓ Easy returns on eligible items</p>
    <div class="card-actions"><button class="add-button" data-add="${product.id}">Add to cart</button><button class="buy-now-button" data-buy="${product.id}">Buy now</button><button class="save-button" data-wish="${product.id}" aria-label="${saved ? "Remove from wishlist" : "Save to wishlist"}" aria-pressed="${saved}">${svgIcon("heart", saved ? "ui-icon saved-icon" : "ui-icon")}</button></div></div></div>
    <div class="notice product-note">Product reviews, comparison, and seller information are sample demo content.</div></div>`;
}

function pageCart() {
  if (!state.user) return `<div class="page-card empty"><div class="empty-emoji">🛒</div><h1>Your cart is waiting</h1><p>Sign in to keep your cart synced and start shopping.</p><button class="primary-button" data-auth="user">Sign in to continue</button></div>`;
  if (!state.cart.length) return `<div class="page-card empty"><div class="empty-emoji">🛍️</div><h1>Your cart is empty</h1><p>Find something you'll love and it will show up here.</p><button class="primary-button" data-page="categories">Start shopping</button></div>`;
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = state.cart.reduce((total, item) => total + item.quantity, 0);
  return `<h1 class="page-title">Your cart <span class="muted">(${itemCount} items)</span></h1><div class="two-column"><div class="page-card">${state.cart.map(item => `<div class="cart-row"><div class="mini-art">${esc(item.emoji)}</div><div><strong>${esc(item.name)}</strong><div class="muted">${money(item.price)} each</div><div class="quantity"><button data-quantity="${item.id}" data-change="-1">−</button><span>${item.quantity}</span><button data-quantity="${item.id}" data-change="1">+</button></div></div><div class="row-total"><strong>${money(item.price * item.quantity)}</strong><br><button class="link-button" data-remove="${item.id}">Remove</button></div></div>`).join("")}</div><aside class="page-card summary"><h2>Price details</h2><div class="summary-row"><span>Subtotal</span><span>${money(subtotal)}</span></div><div class="summary-row"><span>Delivery</span><span class="discount">FREE</span></div><div class="summary-row summary-total"><span>Total</span><span>${money(subtotal)}</span></div><p class="muted">Taxes included where applicable.</p><button class="primary-button" data-page="checkout">Continue to checkout</button></aside></div>`;
}

function pageWishlist() {
  if (!state.user) return `<div class="page-card empty"><div class="empty-emoji">♡</div><h1>Your saved picks</h1><p>Sign in to keep your wishlist across devices.</p><button class="primary-button" data-auth="user">Sign in</button></div>`;
  return `<div class="page-card"><h1 class="page-title">Wishlist & collections</h1><p class="muted">Your saved products, all in one place.</p>${productGrid(state.wishlist)}</div>`;
}

function pageCheckout() {
  if (!state.user) return `<div class="page-card empty"><h1>Sign in to checkout</h1><button class="primary-button" data-auth="user">Sign in</button></div>`;
  const items = state.buyNowProductId
    ? state.products.filter(product => product.id === state.buyNowProductId).map(product => ({ ...product, quantity: 1 }))
    : state.cart;
  if (!items.length) return `<div class="page-card empty"><h1>Your cart is empty</h1><button class="primary-button" data-page="categories">Explore products</button></div>`;
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return `<div class="page-card"><h1 class="page-title">Secure checkout</h1><form id="checkout-form"><div class="two-column"><div><h2>Delivery address</h2><div class="form-grid"><label class="field full">Full address<textarea name="address" required minlength="10" maxlength="300" placeholder="House / street, area, city, state, PIN code"></textarea></label></div>
    <h2 class="checkout-payment-heading">Payment method</h2><div class="choice-row"><label class="choice"><input type="radio" name="payment_method" value="Cash on delivery" checked> Cash on delivery</label><label class="choice"><input type="radio" name="payment_method" value="Demo UPI"> Demo UPI (no real payment)</label></div>
    <div class="notice payment-note">This is a demo store. No real money is charged and no payment details are collected.</div></div>
    <aside class="page-card summary"><h2>Order summary</h2>${items.map(item => `<div class="summary-row"><span>${esc(item.name)} × ${item.quantity}</span><span>${money(item.price * item.quantity)}</span></div>`).join("")}<div class="summary-row summary-total"><span>Total</span><span>${money(total)}</span></div><button class="primary-button" type="submit">Place demo order</button></aside></div></form></div>`;
}

function pageOrders() {
  if (!state.user) return `<div class="page-card empty"><h1>Sign in to view your orders</h1><button class="primary-button" data-auth="user">Sign in</button></div>`;
  return `<div class="page-card"><h1 class="page-title">My orders</h1>${state.orders.length ? state.orders.map(order => `<div class="order-card"><div><strong>Order #K${order.id}</strong><p class="muted">${new Date(order.created_at.replace(" ", "T") + "Z").toLocaleString()} · ${money(order.total)}</p></div><div><span class="status">${esc(order.status)}</span><p><button class="link-button" data-track="${order.id}">Track order →</button></p></div></div>`).join("") : `<div class="empty"><div class="empty-emoji">📦</div><h2>No orders yet</h2><p>Your placed orders will appear here.</p><button class="primary-button" data-page="categories">Shop now</button></div>`}</div>`;
}

async function pageOrderDetail() {
  if (!state.order) return `<div class="page-card empty"><h1>Order not found</h1><button class="primary-button" data-page="orders">Back to orders</button></div>`;
  const order = state.order.order;
  const levels = ["Confirmed", "Packed", "Shipped", "Delivered"];
  const current = levels.indexOf(order.status);
  return `<div class="page-card"><h1 class="page-title">Order details · #K${order.id}</h1><span class="status">${esc(order.status)}</span><div class="steps">${levels.map((_, i) => `<span class="${current >= i && current >= 0 ? "done" : ""}"></span>`).join("")}</div><p class="muted">Delivery to: ${esc(order.address)}</p><p class="muted">Payment: ${esc(order.payment_method)}</p><h2>Items</h2>${state.order.items.map(item => `<div class="cart-row"><div class="mini-art">${esc(item.emoji)}</div><div><strong>${esc(item.product_name)}</strong><p class="muted">Qty ${item.quantity} · ${money(item.price)} each</p></div><strong>${money(item.price * item.quantity)}</strong></div>`).join("")}<div class="summary-row summary-total"><span>Order total</span><span>${money(order.total)}</span></div><button class="link-button" data-page="orders">← All orders</button></div>`;
}

function stopHeroCarousel() {
  if (heroTimer !== null) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

function showHeroSlide(index) {
  const products = state.products.slice(0, heroPickLimit);
  const carousel = document.querySelector(".hero-carousel");
  if (!carousel || !products.length) return;
  state.heroIndex = ((index % products.length) + products.length) % products.length;
  carousel.innerHTML = heroSlideMarkup(products[state.heroIndex], state.heroIndex, products.length);
  const count = document.querySelector("[data-hero-count]");
  if (count) count.textContent = `${state.heroIndex + 1} / ${products.length} picks`;
  const progress = document.querySelector(".carousel-progress");
  if (progress) progress.value = state.heroIndex + 1;
}

function startHeroCarousel() {
  stopHeroCarousel();
  const rotation = document.querySelector(".hero-rotation");
  if (!rotation || state.products.slice(0, heroPickLimit).length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!rotation.dataset.eventsBound) {
    rotation.dataset.eventsBound = "true";
    rotation.addEventListener("mouseenter", stopHeroCarousel);
    rotation.addEventListener("mouseleave", startHeroCarousel);
    rotation.addEventListener("focusin", stopHeroCarousel);
    rotation.addEventListener("focusout", event => {
      if (!rotation.contains(event.relatedTarget)) startHeroCarousel();
    });
  }
  if (rotation.matches(":hover") || rotation.contains(document.activeElement)) return;
  heroTimer = setInterval(() => showHeroSlide(state.heroIndex + 1), 3000);
}

function pageAccount() {
  if (!state.user) return `<div class="page-card empty"><div class="empty-emoji">♙</div><h1>Your account</h1><p>Sign in to manage your details, saved items and orders.</p><button class="primary-button" data-auth="user">Sign in / Create account</button></div>`;
  return `<div class="page-card"><h1 class="page-title">Hey, ${esc(state.user.name)}</h1><p class="muted">${esc(state.user.email)}</p><div class="category-tiles account-tiles"><button class="category-tile" data-page="orders">${svgIcon("package")}My orders</button><button class="category-tile" data-page="wishlist">${svgIcon("heart")}Wishlist</button><button class="category-tile" data-page="help">${svgIcon("headphones")}Help centre</button></div><h2>Account settings</h2><p>Profile · Saved addresses · Payments & wallets · Privacy & security · Notifications</p><button class="link-button" data-action="logout">Log out</button></div>`;
}

async function loadAdmin() {
  state.admin = await api("/api/admin/summary");
}

function pageAdmin() {
  if (!state.user || state.user.role !== "admin") return `<div class="page-card empty"><div class="empty-emoji">🛡️</div><h1>Store administration</h1><p>Manage the demo catalog and customer orders.</p><button class="primary-button" data-auth="admin">Admin sign in</button></div>`;
  if (!state.admin) return `<div class="loading">Loading admin dashboard…</div>`;
  const dashboard = state.admin;
  return `<h1 class="page-title">Store dashboard <span class="status">Admin</span></h1><div class="stats"><div class="stat"><span>Customers</span><strong>${dashboard.users}</strong></div><div class="stat"><span>Active products</span><strong>${dashboard.products}</strong></div><div class="stat"><span>Orders</span><strong>${dashboard.orders}</strong></div><div class="stat"><span>Demo revenue</span><strong>${money(dashboard.revenue)}</strong></div></div>
    <section class="page-card admin-catalog"><div class="section-heading"><h2>Product catalogue</h2><button class="primary-button" data-action="new-product">+ Add product</button></div><div class="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>${dashboard.products_list.map(product => `<tr><td>${esc(product.emoji)} ${esc(product.name)}</td><td>${esc(product.category)}</td><td>${money(product.price)}</td><td>${product.stock}</td><td><button class="link-button" data-edit-product="${product.id}">Edit</button><button class="link-button" data-delete-product="${product.id}">Remove</button></td></tr>`).join("")}</tbody></table></div></section>
    <section class="page-card"><h2>Recent orders</h2><div class="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>${dashboard.recent_orders.map(order => `<tr><td>#K${order.id}</td><td>${esc(order.customer)}</td><td>${money(order.total)}</td><td><select data-order-status="${order.id}">${["Confirmed", "Packed", "Shipped", "Delivered", "Cancelled"].map(status => `<option ${status === order.status ? "selected" : ""}>${status}</option>`).join("")}</select></td></tr>`).join("") || `<tr><td colspan="4">No orders yet.</td></tr>`}</tbody></table></div></section>`;
}

function pageSimple() {
  const pages = {
    categories: ["Shop categories", "Browse the store by department.", `<div class="category-tiles">${state.categories.map(name => `<button class="category-tile" data-category="${esc(name)}">${svgIcon(icons[name] || "bag")}${esc(name)}</button>`).join("")}</div>`],
    help: ["Help centre", "Need a hand? This demo support centre can help you find your way.", `<div class="page-card"><h2>Frequently asked questions</h2><details><summary>How do I place an order?</summary><p>Add an item to your cart, sign in, and use demo checkout.</p></details><details><summary>Are payments real?</summary><p>No. This demo never collects payment information or charges money.</p></details><details><summary>Where can I track my order?</summary><p>Open Account → My orders → Track order.</p></details><p>For demo support, use the local help centre.</p></div>`],
    about: ["About this Flipkart demo", "An unofficial learning project that explores common shopping flows.", `<div class="page-card"><p>This local demo has a sample catalog, user accounts and an administrator dashboard. It is not affiliated with Flipkart and does not use Flipkart logos or product artwork. Checkout is simulated.</p></div>`],
    seller: ["Seller centre", "Manage products in the demo store.", `<div class="page-card"><p>Seller registration is represented by the admin catalogue tools. Sign in as an administrator to add, update or remove demo products.</p><button class="primary-button" data-auth="admin">Admin sign in</button></div>`],
    privacy: ["Privacy & security", "This local demo stores account and order data in a SQLite file on this computer. Passwords are stored as PBKDF2 hashes. Do not enter real payment data."],
    terms: ["Terms & conditions", "Use this demo for evaluation only. Prices, inventory and payment options are sample data; no real transactions are processed."],
    notfound: ["Page not found", "We couldn't find that page. Let's get you back to the store.", `<button class="primary-button" data-page="home">Go to home</button>`],
  };
  const [title, description, body = ""] = pages[state.page] || pages.notfound;
  return `<div class="page-card"><h1 class="page-title">${esc(title)}</h1><p class="muted">${esc(description)}</p>${body}</div>`;
}

function pageNotFound() {
  return `<div class="page-card empty"><div class="empty-emoji">🛍️</div><h1>That product isn't here</h1><button class="primary-button" data-page="home">Back to home</button></div>`;
}

async function render() {
  stopHeroCarousel();
  document.body.classList.toggle("value365-mode", state.page === "offers");
  document.body.classList.toggle("travel-mode", state.page === "travel");
  updateHeader();
  const activeBrandPage = state.page === "search" ? "categories" : state.page;
  document.querySelectorAll(".brand-tab[data-page]").forEach(button => {
    const active = ["home", "offers", "travel"].includes(activeBrandPage) && button.dataset.page === activeBrandPage;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll(".mobile-nav [data-page]").forEach(button => button.classList.toggle("active", button.dataset.page === state.page || (state.page === "product" && button.dataset.page === "categories")));
  if (state.page === "home") { app.innerHTML = pageHome(); startHeroCarousel(); }
  else if (state.page === "play") app.innerHTML = pagePlay();
  else if (state.page === "offers") app.innerHTML = pageOffers();
  else if (state.page === "travel") app.innerHTML = pageTravel();
  else if (state.page === "categories" || state.page === "search") app.innerHTML = pageListing();
  else if (state.page === "product") app.innerHTML = pageProduct();
  else if (state.page === "cart") app.innerHTML = pageCart();
  else if (state.page === "wishlist") app.innerHTML = pageWishlist();
  else if (state.page === "checkout") app.innerHTML = pageCheckout();
  else if (state.page === "orders") app.innerHTML = pageOrders();
  else if (state.page === "order") app.innerHTML = await pageOrderDetail();
  else if (state.page === "account") app.innerHTML = pageAccount();
  else if (state.page === "admin") {
    if (state.user?.role === "admin") {
      try { await loadAdmin(); } catch (error) { app.innerHTML = `<div class="page-card"><p class="error-text">${esc(error.message)}</p></div>`; return; }
    }
    app.innerHTML = pageAdmin();
  } else app.innerHTML = pageSimple();
  if (state.page === "categories" || state.page === "search" || state.page === "offers") {
    const select = document.querySelector("#sort-select");
    if (select) select.addEventListener("change", () => { state.sort = select.value; state.catalogPage = 1; render(); });
  }
  if (state.page === "checkout") {
    document.querySelector("#checkout-form").addEventListener("submit", placeOrder);
  }
  if (state.page === "travel") {
    document.querySelector("#travel-search-form").addEventListener("submit", event => {
      event.preventDefault();
      const query = String(new FormData(event.currentTarget).get("destination") || "").trim().toLowerCase();
      const matches = travelDestinations.filter(destination => `${destination.name} ${destination.detail}`.toLowerCase().includes(query));
      const resultNode = document.querySelector("#travel-destination-results");
      resultNode.innerHTML = travelDestinationCards(matches);
      document.querySelector("#travel-search-status").textContent = query
        ? `${matches.length} trip ${matches.length === 1 ? "idea" : "ideas"} found for “${query}”.`
        : "Browse destination inspiration below. Travel availability is not live.";
    });
  }
}

document.addEventListener("error", event => {
  if (event.target instanceof HTMLImageElement && event.target.classList.contains("product-photo")) {
    event.target.parentElement.classList.add("photo-failed");
  }
}, true);

function go(page) {
  state.page = page;
  if (page !== "checkout") state.buyNowProductId = null;
  state.catalogPage = 1;
  state.productId = null;
  if (page !== "categories") state.category = "";
  if (page !== "search") state.query = "";
  if (page === "cart" || page === "wishlist" || page === "orders" || page === "account") refreshState().then(render).catch(error => toast(error.message));
  else render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openAuth(role = "user", mode = "login", next = null) {
  state.authRole = role;
  state.authMode = mode;
  state.authNext = next;
  renderAuthModal();
}

function renderAuthModal(errorMessage = "") {
  const admin = state.authRole === "admin";
  modalRoot.innerHTML = `<div class="modal-backdrop" data-close-modal><section class="modal" role="dialog" aria-modal="true" aria-labelledby="auth-title"><div class="modal-head"><div><h2 id="auth-title">${admin ? "Admin sign in" : (state.authMode === "signup" ? "Create your account" : "Welcome back")}</h2><span class="muted">${admin ? "Store management access" : "Sign in or create a free account"}</span></div><button class="close-button" data-action="close-modal" aria-label="Close">${svgIcon("close")}</button></div>
    ${!admin ? `<div class="auth-tabs"><button class="${state.authMode === "login" ? "active" : ""}" data-auth-mode="login">Sign in</button><button class="${state.authMode === "signup" ? "active" : ""}" data-auth-mode="signup">Create account</button></div>` : ""}
    <form id="auth-form">${state.authMode === "signup" && !admin ? `<label class="field">Your name<input name="name" required minlength="2" maxlength="80" autocomplete="name"></label>` : ""}
    <label class="field field-spaced">Email address<input name="email" type="email" required autocomplete="email"></label>
    <label class="field field-spaced">Password<input name="password" type="password" required minlength="${state.authMode === "signup" ? "8" : "1"}" maxlength="256" autocomplete="${state.authMode === "signup" ? "new-password" : "current-password"}"></label>
    <p class="error-text">${esc(errorMessage)}</p><button class="primary-button" type="submit">${state.authMode === "signup" ? "Create account" : "Sign in"}</button></form>
    ${admin ? `<p class="muted small-note">Local demo credential is printed in the server console and README.</p>` : ""}</section></div>`;
  document.querySelector("#auth-form").addEventListener("submit", submitAuth);
}

async function renderLocationModal() {
  modalRoot.innerHTML = `<div class="modal-backdrop" data-close-modal><section class="modal" role="dialog" aria-modal="true" aria-labelledby="location-title"><div class="modal-head"><div><h2 id="location-title">Enter your full delivery address</h2><span class="muted">Include your house or flat, street, area, city, state and PIN code.</span></div><button class="close-button" data-action="close-modal" aria-label="Close">${svgIcon("close")}</button></div><form id="delivery-location-form"><label class="field field-spaced">Full delivery address<textarea name="location" required minlength="10" maxlength="250" rows="4" autocomplete="street-address" placeholder="House / flat, street, area, city, state, PIN code">${esc(state.location)}</textarea></label><p class="error-text" id="location-error" aria-live="polite"></p><button class="primary-button" type="submit">Save location</button></form></section></div>`;
  document.querySelector("#delivery-location-form").addEventListener("submit", event => {
    event.preventDefault();
    const location = String(new FormData(event.currentTarget).get("location") || "").trim().replace(/\s+/g, " ");
    if (location.length < 10) {
      document.querySelector("#location-error").textContent = "Enter your house or flat, street, area, city, state and PIN code.";
      return;
    }
    try {
      localStorage.setItem("flipkartDeliveryLocation", location);
    } catch (error) {
      document.querySelector("#location-error").textContent = "Could not save your location in this browser. Check its storage settings and try again.";
      return;
    }
    state.location = location;
    modalRoot.innerHTML = "";
    updateHeader();
    toast(`Delivery location updated to ${location}.`);
  });
}

async function submitAuth(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const payload = Object.fromEntries(form.entries());
  const endpoint = state.authRole === "admin" ? "/api/auth/admin" : (state.authMode === "signup" ? "/api/auth/signup" : "/api/auth/login");
  try {
    const result = await api(endpoint, { method: "POST", body: JSON.stringify(payload) });
    state.user = result.user;
    modalRoot.innerHTML = "";
    if (state.user.role === "user") await refreshState();
    toast(`Welcome${state.user.name ? `, ${state.user.name.split(" ")[0]}` : ""}!`);
    const next = state.authNext;
    state.authNext = null;
    if (next === "checkout") state.page = "checkout";
    else if (typeof next === "string" && next.startsWith("buy-now:")) {
      state.buyNowProductId = Number(next.slice(8));
      state.page = "checkout";
    }
    else if (state.user.role === "admin") state.page = "admin";
    else if (state.page === "cart" || state.page === "wishlist") { /* Keep the requested shopping page. */ }
    await render();
  } catch (error) {
    renderAuthModal(error.message);
  }
}

async function addToCart(productId, quantity) {
  if (!state.user) { openAuth("user", "login", "cart"); return; }
  try {
    await api("/api/cart", { method: "POST", body: JSON.stringify({ product_id: Number(productId), quantity, increment: true }) });
    await refreshState();
    toast("Added to your cart.");
    await render();
  } catch (error) { toast(error.message); }
}

function buyNow(productId) {
  const product = state.products.find(item => item.id === Number(productId));
  if (!product) { toast("That product is no longer available."); return; }
  if (!state.user) { openAuth("user", "login", `buy-now:${product.id}`); return; }
  state.buyNowProductId = product.id;
  state.page = "checkout";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function toggleWishlist(productId) {
  if (!state.user) { openAuth("user", "login", "wishlist"); return; }
  try {
    const result = await api("/api/wishlist", { method: "POST", body: JSON.stringify({ product_id: Number(productId) }) });
    await refreshState();
    toast(result.added ? "Saved to your wishlist." : "Removed from your wishlist.");
    await render();
  } catch (error) { toast(error.message); }
}

async function setCartQuantity(productId, quantity) {
  try {
    if (quantity <= 0) await api(`/api/cart?id=${productId}`, { method: "DELETE" });
    else await api("/api/cart", { method: "POST", body: JSON.stringify({ product_id: productId, quantity }) });
    await refreshState();
    await render();
  } catch (error) { toast(error.message); }
}

async function placeOrder(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  try {
    const orderData = Object.fromEntries(form.entries());
    if (state.buyNowProductId) {
      orderData.product_id = state.buyNowProductId;
      orderData.quantity = 1;
    }
    const result = await api("/api/orders", { method: "POST", body: JSON.stringify(orderData) });
    await refreshState();
    state.order = await api(`/api/order?id=${result.order_id}`);
    state.buyNowProductId = null;
    state.page = "order";
    toast("Your demo order has been placed.");
    await render();
  } catch (error) { toast(error.message); }
}

async function openOrder(orderId) {
  try {
    state.order = await api(`/api/order?id=${orderId}`);
    state.page = "order";
    await render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) { toast(error.message); }
}

function productForm(product = null) {
  const item = product || { name: "", category: "Mobiles", price: "", original_price: "", emoji: "🛍️", description: "", stock: 10 };
  return `<div class="modal-backdrop" data-close-modal><section class="modal" role="dialog" aria-modal="true"><div class="modal-head"><h2>${product ? "Edit product" : "Add a product"}</h2><button class="close-button" data-action="close-modal" aria-label="Close">${svgIcon("close")}</button></div><form id="product-form" data-id="${product?.id || ""}"><div class="form-grid">
    <label class="field full">Product name<input name="name" maxlength="100" required value="${esc(item.name)}"></label>
    <label class="field">Category<select name="category">${state.categories.map(name => `<option ${name === item.category ? "selected" : ""}>${esc(name)}</option>`).join("")}</select></label>
    <label class="field">Emoji<input name="emoji" maxlength="8" value="${esc(item.emoji)}"></label>
    <label class="field">Price (₹)<input name="price" type="number" min="0" required value="${item.price}"></label>
    <label class="field">Original price (₹)<input name="original_price" type="number" min="0" required value="${item.original_price}"></label>
    <label class="field">Stock<input name="stock" type="number" min="0" required value="${item.stock}"></label>
    <label class="field full">Description<textarea name="description" maxlength="400">${esc(item.description)}</textarea></label>
    </div><p class="error-text"></p><button class="primary-button" type="submit">Save product</button></form></section></div>`;
}

let activeRecognition = null;
function startVoiceSearch() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    toast("Voice search is not supported in this browser.");
    return;
  }
  if (activeRecognition) {
    activeRecognition.stop();
    return;
  }
  const button = document.querySelector(".voice-search");
  const input = document.querySelector("#search-input");
  const recognition = new Recognition();
  activeRecognition = recognition;
  recognition.lang = navigator.language || "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  button.classList.add("listening");
  button.setAttribute("aria-pressed", "true");
  recognition.onresult = event => {
    const result = event.results && event.results[0] && event.results[0][0];
    if (!result || !result.transcript.trim()) {
      toast("No speech detected. Try again.");
      return;
    }
    input.value = result.transcript.trim();
    performSearch();
  };
  recognition.onerror = event => {
    if (event.error === "aborted") return;
    if (event.error === "not-allowed" || event.error === "service-not-allowed") {
      toast("Allow microphone access to use voice search.");
    } else if (event.error === "no-speech") {
      toast("No speech detected. Try again.");
    } else {
      toast(`Voice search failed: ${event.error}.`);
    }
  };
  recognition.onend = () => {
    if (activeRecognition === recognition) activeRecognition = null;
    button.classList.remove("listening");
    button.setAttribute("aria-pressed", "false");
  };
  try {
    recognition.start();
  } catch (error) {
    activeRecognition = null;
    button.classList.remove("listening");
    button.setAttribute("aria-pressed", "false");
    toast(`Voice search could not start: ${error.message}`);
  }
}

document.addEventListener("click", async event => {
  if (event.target.classList.contains("modal-backdrop")) { modalRoot.innerHTML = ""; return; }
  const target = event.target.closest("button, [data-product]");
  if (!target) return;
  if (target.matches(".voice-search")) { startVoiceSearch(); return; }
  if (target.dataset.action === "close-modal") { modalRoot.innerHTML = ""; return; }
  if (target.dataset.action === "close-floating") { target.closest(".floating-deal").remove(); return; }
  if (target.dataset.action === "travel-demo") { toast("Travel availability and booking are not connected in this demo."); return; }
  if (target.dataset.action === "travel-trips") { toast("Your demo trips will appear here after travel booking is connected."); return; }
  if (target.dataset.travelCity) {
    const destinationInput = document.querySelector("#travel-destination");
    if (destinationInput) {
      destinationInput.value = target.dataset.travelCity;
      destinationInput.form.requestSubmit();
    }
    return;
  }
  if (target.dataset.action === "retry") { start(); return; }
  if (target.dataset.action === "delivery-location") { renderLocationModal(); return; }
  if (target.dataset.action === "account") {
    if (state.user) go("account");
    else openAuth("user");
    return;
  }
  if (target.dataset.page) { go(target.dataset.page); return; }
  if (target.hasAttribute("data-hero-step")) {
    showHeroSlide(state.heroIndex + Number(target.dataset.heroStep));
    startHeroCarousel();
    return;
  }
  if (target.hasAttribute("data-reel-next")) {
    const feed = target.closest(".reels-feed");
    const next = target.closest(".reel-slide").nextElementSibling;
    if (feed && next) {
      const top = feed.scrollTop + next.getBoundingClientRect().top - feed.getBoundingClientRect().top;
      feed.scrollTo({ top, behavior: "smooth" });
    }
    return;
  }
  if (target.dataset.catalogPage) {
    state.catalogPage = Number(target.dataset.catalogPage);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (target.dataset.category) { state.category = target.dataset.category; state.query = ""; state.catalogPage = 1; state.page = "categories"; render(); return; }
  if (target.dataset.product) { state.productId = Number(target.dataset.product); state.page = "product"; render(); return; }
  if (target.dataset.add) { addToCart(target.dataset.add, 1); return; }
  if (target.dataset.buy) { buyNow(target.dataset.buy); return; }
  if (target.dataset.wish) { toggleWishlist(Number(target.dataset.wish)); return; }
  if (target.dataset.auth) { openAuth(target.dataset.auth); return; }
  if (target.dataset.authMode) { state.authMode = target.dataset.authMode; renderAuthModal(); return; }
  if (target.dataset.action === "logout") {
    try { await api("/api/auth/logout", { method: "POST", body: "{}" }); state.user = null; state.cart = []; state.wishlist = []; state.orders = []; state.page = "home"; toast("You are signed out."); await render(); }
    catch (error) { toast(error.message); }
    return;
  }
  if (target.dataset.quantity) {
    const item = state.cart.find(entry => entry.id === Number(target.dataset.quantity));
    if (item) await setCartQuantity(item.id, target.dataset.change === "-1" ? item.quantity - 1 : item.quantity + 1);
    return;
  }
  if (target.dataset.remove) { await api(`/api/cart?id=${target.dataset.remove}`, { method: "DELETE" }).then(refreshState).then(render).catch(error => toast(error.message)); return; }
  if (target.dataset.track) { openOrder(target.dataset.track); return; }
  if (target.dataset.action === "new-product") { modalRoot.innerHTML = productForm(); attachProductForm(); return; }
  if (target.dataset.editProduct) {
    const product = state.admin?.products_list.find(item => item.id === Number(target.dataset.editProduct));
    if (product) { modalRoot.innerHTML = productForm(product); attachProductForm(); }
    return;
  }
  if (target.dataset.deleteProduct) {
    if (!confirm("Remove this product from the store?")) return;
    try { await api(`/api/admin/products?id=${target.dataset.deleteProduct}`, { method: "DELETE" }); toast("Product removed."); await render(); }
    catch (error) { toast(error.message); }
  }
});

function attachProductForm() {
  document.querySelector("#product-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    payload.price = Number(payload.price);
    payload.original_price = Number(payload.original_price);
    payload.stock = Number(payload.stock);
    const id = event.currentTarget.dataset.id;
    if (id) payload.id = Number(id);
    try {
      await api("/api/admin/products", { method: id ? "PATCH" : "POST", body: JSON.stringify(payload) });
      modalRoot.innerHTML = "";
      toast(id ? "Product updated." : "Product added.");
      await render();
    } catch (error) {
      document.querySelector("#product-form .error-text").textContent = error.message;
    }
  });
}

function performSearch() {
  const query = document.querySelector("#search-input").value.trim();
  if (!query) {
    toast("Enter a product name to search.");
    document.querySelector("#search-input").focus();
    return;
  }
  state.query = query;
  state.category = "";
  state.catalogPage = 1;
  state.page = "search";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelector("#search-form").addEventListener("submit", event => {
  event.preventDefault();
  performSearch();
});
document.querySelector("#search-submit").addEventListener("click", performSearch);
renderStaticIcons();

document.addEventListener("change", async event => {
  if (!event.target.matches("[data-order-status]")) return;
  try {
    await api("/api/admin/order-status", { method: "POST", body: JSON.stringify({ order_id: Number(event.target.dataset.orderStatus), status: event.target.value }) });
    toast("Order status updated.");
  } catch (error) { toast(error.message); await render(); }
});

async function start() {
  try {
    const products = await api("/api/products");
    state.products = products.products;
    state.categories = products.categories;
    await refreshUser();
    await render();
  } catch (error) {
    app.innerHTML = `<div class="page-card empty"><h1>Store server is unavailable</h1><p>${esc(error.message)}</p><p class="muted">Double-click <code>start.bat</code>, keep its terminal window open, and refresh this page.</p><button class="primary-button" data-action="retry">Retry connection</button></div>`;
  }
}

start();
