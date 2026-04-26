const PRODUCTS = [
  {
    id: "p1",
    name: "Student Pro Laptop",
    category: "gadgets",
    price: 49999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
  },
  {
    id: "p2",
    name: "Smart Study Phone",
    category: "gadgets",
    price: 18999,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
  },
  {
    id: "p3",
    name: "Wireless Headphones",
    category: "electronics",
    price: 2499,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
  },
  {
    id: "p4",
    name: "Fast USB-C Charger",
    category: "electronics",
    price: 899,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800",
  },
  {
    id: "p5",
    name: "Smart Notebook Set",
    category: "stationery",
    price: 599,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800",
  },
  {
    id: "p6",
    name: "Exam Pen Bundle",
    category: "stationery",
    price: 249,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800",
  },
  {
    id: "p7",
    name: "SSD 1TB",
    category: "gadgets",
    price: 5499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1591799265444-d66432b91588?w=800",
  },
  {
    id: "p8",
    name: "Smart Desk Lamp",
    category: "electronics",
    price: 1299,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1534383506676-80be29aa98b7?w=800",
  },
  {
    id: "p9",
    name: "Bluetooth Keyboard",
    category: "gadgets",
    price: 1599,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800",
  },
  {
    id: "p10",
    name: "Ergonomic Wireless Mouse",
    category: "gadgets",
    price: 999,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800",
  },
  {
    id: "p11",
    name: "Portable External HDD 2TB",
    category: "gadgets",
    price: 6499,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800",
  },
  {
    id: "p12",
    name: "Laptop Cooling Pad",
    category: "gadgets",
    price: 1399,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=800",
  },
  {
    id: "p13",
    name: "True Wireless Earbuds",
    category: "electronics",
    price: 2199,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800",
  },
  {
    id: "p14",
    name: "Power Bank 20000mAh",
    category: "electronics",
    price: 1799,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800",
  },
  {
    id: "p15",
    name: "USB Hub Multiport Adapter",
    category: "electronics",
    price: 1199,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=800",
  },
  {
    id: "p16",
    name: "Study Table Ring Light",
    category: "electronics",
    price: 1499,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800",
  },
  {
    id: "p17",
    name: "A4 Spiral Notebook Pack",
    category: "stationery",
    price: 399,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800",
  },
  {
    id: "p18",
    name: "Highlighter Set (6 Colors)",
    category: "stationery",
    price: 199,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=800",
  },
  {
    id: "p19",
    name: "Geometry Box Pro",
    category: "stationery",
    price: 349,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800",
  },
  {
    id: "p20",
    name: "Sticky Notes Mega Pack",
    category: "stationery",
    price: 179,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=800",
  },
  {
    id: "p21",
    name: "Programming Laptop Stand",
    category: "gadgets",
    price: 1299,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=800",
  },
  {
    id: "p22",
    name: "Noise-Cancel Mic Headset",
    category: "gadgets",
    price: 3299,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=800",
  },
  {
    id: "p23",
    name: "Tablet 10-inch",
    category: "gadgets",
    price: 15999,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800",
  },
  {
    id: "p24",
    name: "Webcam HD 1080p",
    category: "gadgets",
    price: 1899,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800",
  },
  {
    id: "p25",
    name: "Mechanical Keyboard Mini",
    category: "gadgets",
    price: 2799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800",
  },
  {
    id: "p26",
    name: "Graphic Drawing Tablet",
    category: "gadgets",
    price: 4599,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?w=800",
  },
  {
    id: "p27",
    name: "USB-C Docking Station",
    category: "gadgets",
    price: 3899,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800",
  },
  {
    id: "p28",
    name: "Portable Monitor 15.6",
    category: "gadgets",
    price: 11999,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800",
  },
  {
    id: "p29",
    name: "WiFi Router Dual Band",
    category: "gadgets",
    price: 2499,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?w=800",
  },
  {
    id: "p30",
    name: "Portable SSD 512GB",
    category: "gadgets",
    price: 5199,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?w=800",
  },
  {
    id: "p31",
    name: "Study Desk Bluetooth Speaker",
    category: "electronics",
    price: 1499,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800",
  },
  {
    id: "p32",
    name: "LED Strip Lights",
    category: "electronics",
    price: 799,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1550985543-49d6f81d4f4a?w=800",
  },
  {
    id: "p33",
    name: "Universal Travel Adapter",
    category: "electronics",
    price: 999,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1621847468516-1a95f47f0c8d?w=800",
  },
  {
    id: "p34",
    name: "Clip-On Reading Light",
    category: "electronics",
    price: 599,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800",
  },
  {
    id: "p35",
    name: "Wireless Presentation Clicker",
    category: "electronics",
    price: 1299,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=800",
  },
  {
    id: "p36",
    name: "Phone Tripod Stand",
    category: "electronics",
    price: 699,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=800",
  },
  {
    id: "p37",
    name: "Smart Plug WiFi",
    category: "electronics",
    price: 899,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800",
  },
  {
    id: "p38",
    name: "Digital Alarm Study Clock",
    category: "electronics",
    price: 1099,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800",
  },
  {
    id: "p39",
    name: "Rechargeable Study Lamp",
    category: "electronics",
    price: 1599,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800",
  },
  {
    id: "p40",
    name: "Cable Organizer Kit",
    category: "electronics",
    price: 499,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
  },
  {
    id: "p41",
    name: "Hardcover Journal",
    category: "stationery",
    price: 299,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800",
  },
  {
    id: "p42",
    name: "Premium Ball Pen Set",
    category: "stationery",
    price: 349,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800",
  },
  {
    id: "p43",
    name: "Monthly Planner Book",
    category: "stationery",
    price: 249,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
  },
  {
    id: "p44",
    name: "Marker Pen Set",
    category: "stationery",
    price: 279,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800",
  },
  {
    id: "p45",
    name: "Clipboard with Storage",
    category: "stationery",
    price: 399,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800",
  },
  {
    id: "p46",
    name: "Desk Organizer Box",
    category: "stationery",
    price: 549,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800",
  },
  {
    id: "p47",
    name: "Index Cards Pack",
    category: "stationery",
    price: 129,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=800",
  },
  {
    id: "p48",
    name: "Binder File Folder Set",
    category: "stationery",
    price: 449,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=800",
  },
  {
    id: "p49",
    name: "Transparent Pencil Pouch",
    category: "stationery",
    price: 159,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800",
  },
  {
    id: "p50",
    name: "Exam Writing Pad",
    category: "stationery",
    price: 199,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800",
  },
];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const inr = (n) => `INR ${n.toLocaleString("en-IN")}`;

const CATEGORY_SPECS = {
  gadgets: {
    Brand: "StudentTech",
    Warranty: "1 Year",
    "Ideal For": "Online classes, coding, assignments",
    "Battery Support": "Up to 8 hours",
    Connectivity: "WiFi / Bluetooth / USB",
  },
  electronics: {
    Brand: "ElectraSmart",
    Warranty: "6 Months",
    "Ideal Use": "Study desk and daily student use",
    "Power Type": "Rechargeable / Plug-in",
    Compatibility: "Android, iOS, Windows, macOS",
  },
  stationery: {
    Brand: "WriteWell",
    Material: "High-quality student grade",
    "Ideal For": "Notes, exams, assignments",
    "Pack Type": "Value student pack",
    EcoFriendly: "Yes",
  },
};

const PRODUCT_SPEC_OVERRIDES = {
  p1: { Processor: "Intel Core i5", RAM: "16GB", Storage: "512GB SSD" },
  p2: { Display: "6.5-inch FHD", RAM: "8GB", Storage: "128GB" },
  p3: { Type: "Over-Ear", "Noise Control": "Passive", "Play Time": "30 hours" },
  p4: { Output: "33W", Cable: "USB-C Included", Protection: "Overcharge Safe" },
  p7: { Interface: "NVMe", Speed: "3500 MB/s", Capacity: "1TB" },
  p11: { Capacity: "2TB", Interface: "USB 3.0", Weight: "190g" },
  p14: { Capacity: "20000mAh", Output: "22.5W", Ports: "USB-A + USB-C" },
  p17: { Sheets: "300 Total", Size: "A4", Ruling: "Single line" },
  p30: { Capacity: "512GB", Speed: "1050 MB/s", Interface: "USB 3.2 Gen 2" },
  p43: { Pages: "120", Format: "Monthly + Weekly", Binding: "Hardbound" },
};

const storage = {
  get: (k, fallback) => JSON.parse(localStorage.getItem(k) || JSON.stringify(fallback)),
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};

function getCart() {
  return storage.get("smm_cart", []);
}
function setCart(data) {
  storage.set("smm_cart", data);
  updateCartCount();
}
function getUser() {
  return storage.get("smm_user", null);
}

function renderNavbar() {
  const user = getUser();
  const path = location.pathname.split("/").pop() || "index.html";
  const nav = `
    <div class="site-nav">
      <div class="container nav-inner">
        <a class="brand" href="index.html">Student Mini Mart</a>
        <nav class="nav-links">
          <a class="${path === "index.html" ? "active" : ""}" href="index.html">Home</a>
          <a class="${path === "products.html" ? "active" : ""}" href="products.html">Products</a>
          <a class="${path === "favourites.html" ? "active" : ""}" href="favourites.html">Favourites</a>
          <a class="${path === "cart.html" ? "active" : ""}" href="cart.html" aria-label="Cart" title="Cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 7h15l-1.5 8.5H7.5L6 7Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              <path d="M6 7 5 3H2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" fill="currentColor"/>
              <path d="M17 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" fill="currentColor"/>
            </svg>
            <span id="cartCount" class="badge">0</span>
          </a>
          <a class="${path === "auth.html" ? "active" : ""}" href="auth.html" aria-label="${user ? "Profile" : "Login"}" title="${user ? "Profile" : "Login"}">
            ${user ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 21a8 8 0 0 0-16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" fill="currentColor"/>
            </svg>` : "Login"}
          </a>
          <button id="themeBtn" class="icon-btn" type="button">Toggle Theme</button>
        </nav>
      </div>
    </div>
  `;
  $("#navbar").innerHTML = nav;

  const toggleTheme = () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("smm_theme", next);
  };
  $("#themeBtn")?.addEventListener("click", toggleTheme);
}

function renderFooter() {
  $("#footer").innerHTML = `
    <div class="footer">
      <div class="container">
        <p>Built for students. Smart shopping, better learning.</p>
      </div>
    </div>
  `;
}

function updateCartCount() {
  const totalQty = getCart().reduce((sum, i) => sum + i.qty, 0);
  const el = $("#cartCount");
  if (el) el.textContent = totalQty;
}

function addToCart(productId, qty = 1) {
  const safeQty = Math.max(1, Number(qty) || 1);
  const cart = getCart();
  const idx = cart.findIndex((i) => i.id === productId);
  if (idx >= 0) cart[idx].qty += safeQty;
  else cart.push({ id: productId, qty: safeQty });
  setCart(cart);
}

function getWishlist() {
  return storage.get("smm_wishlist", []);
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getProductSpecifications(product) {
  return {
    ...(CATEGORY_SPECS[product.category] || {}),
    ...(PRODUCT_SPEC_OVERRIDES[product.id] || {}),
  };
}

function toggleWishlist(id) {
  const list = getWishlist();
  const has = list.includes(id);
  const next = has ? list.filter((x) => x !== id) : [...list, id];
  storage.set("smm_wishlist", next);
}

function productCard(p) {
  const wished = getWishlist().includes(p.id);
  return `
    <article class="card product-card">
      <a href="product.html?id=${p.id}">
        <img class="product-image" src="${p.image}" alt="${p.name}">
      </a>
      <div class="product-meta">
        <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <button class="wishlist" data-wish="${p.id}" title="Toggle Wishlist">${wished ? "❤" : "♡"}</button>
      </div>
      <p class="muted">${p.category} | Rating: ${p.rating}</p>
      <div class="product-meta">
        <span class="price">${inr(p.price)}</span>
        <div style="display:flex; gap:0.5rem; align-items:center;">
          <input
            type="number"
            min="1"
            value="1"
            class="qty-input"
            data-qty="${p.id}"
            aria-label="Quantity for ${p.name}"
            style="width:72px;"
          />
          <button class="btn btn-primary" data-add="${p.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function bindProductActions(scope = document) {
  scope.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.getAttribute("data-add");
      const qtyInput = scope.querySelector(`[data-qty="${id}"]`);
      addToCart(id, qtyInput?.value);
    });
  });
  scope.querySelectorAll("[data-wish]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      toggleWishlist(e.currentTarget.getAttribute("data-wish"));
      e.currentTarget.textContent = e.currentTarget.textContent === "♡" ? "❤" : "♡";
    });
  });
}

function initHome() {
  const area = $("#featuredProducts");
  if (!area) return;
  area.innerHTML = PRODUCTS.slice(0, 4).map(productCard).join("");
  bindProductActions(area);
}

function initProductDetails() {
  const wrap = $("#productDetails");
  if (!wrap) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = getProductById(productId);
  if (!product) {
    wrap.innerHTML = `<p class="empty card">Product not found.</p>`;
    return;
  }

  const wished = getWishlist().includes(product.id);
  const specs = getProductSpecifications(product);
  wrap.innerHTML = `
    <section class="card split">
      <div>
        <img class="product-image" style="height: 320px;" src="${product.image}" alt="${product.name}" />
      </div>
      <div class="form">
        <h1>${product.name}</h1>
        <p class="muted">Category: ${product.category}</p>
        <p class="muted">Student rating: ${product.rating} / 5</p>
        <p class="price" style="font-size:1.4rem;">${inr(product.price)}</p>
        <p>
          This product is curated for students, balancing performance, durability,
          and affordability for daily study and project needs.
        </p>
        <div class="card" style="padding:0.85rem;">
          <h3 style="margin-top:0;">Specifications</h3>
          <ul style="margin:0; padding-left:1rem;">
            ${Object.entries(specs)
              .map(([key, value]) => `<li><strong>${key}:</strong> ${value}</li>`)
              .join("")}
          </ul>
        </div>
        <div style="display:flex; gap:0.6rem; align-items:center; flex-wrap:wrap;">
          <input
            id="productQty"
            type="number"
            min="1"
            value="1"
            style="width:90px;"
            aria-label="Product quantity"
          />
          <button id="detailAddBtn" class="btn btn-primary" type="button">Add to Cart</button>
          <button id="detailWishBtn" class="wishlist" type="button">${wished ? "❤" : "♡"} Wishlist</button>
        </div>
      </div>
    </section>
  `;

  $("#detailAddBtn")?.addEventListener("click", () => {
    addToCart(product.id, $("#productQty")?.value);
  });
  $("#detailWishBtn")?.addEventListener("click", (e) => {
    toggleWishlist(product.id);
    const nextWished = getWishlist().includes(product.id);
    e.currentTarget.textContent = `${nextWished ? "❤" : "♡"} Favourite`;
  });
}

function initFavourites() {
  const area = $("#favouritesGrid");
  if (!area) return;

  const favIds = getWishlist();
  const list = favIds.map((id) => getProductById(id)).filter(Boolean);
  area.innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p class="empty card">No favourite products yet.</p>`;
  bindProductActions(area);
}

function initProducts() {
  const area = $("#productGrid");
  if (!area) return;
  const qInput = $("#searchInput");
  const cFilter = $("#categoryFilter");

  // Support searching from other pages (e.g., Home search).
  const params = new URLSearchParams(window.location.search);
  const qParam = params.get("q");
  const catParam = params.get("cat");
  if (qParam && qInput) qInput.value = qParam;
  if (catParam && cFilter) cFilter.value = catParam;

  const render = () => {
    const q = (qInput.value || "").toLowerCase().trim();
    const cat = cFilter.value;
    const list = PRODUCTS.filter((p) => {
      const byCategory = cat === "all" || p.category === cat;
      const byQuery = !q || p.name.toLowerCase().includes(q);
      return byCategory && byQuery;
    });
    area.innerHTML = list.length
      ? list.map(productCard).join("")
      : `<p class="empty card">No products found. Try another search.</p>`;
    bindProductActions(area);
  };

  qInput.addEventListener("input", render);
  cFilter.addEventListener("change", render);
  render();
}

function initCategoryPage() {
  const area = $("#categoryProductGrid");
  if (!area) return;
  const category = area.getAttribute("data-category");
  const title = $("#categoryTitle");
  const descriptions = {
    gadgets: "Phones, laptops, processors, and accessories for productivity.",
    electronics: "Headphones, chargers, and smart devices for daily student life.",
    stationery: "Books, pens, notebooks, and writing essentials.",
  };
  const labels = {
    gadgets: "Student Gadgets",
    electronics: "Electronics",
    stationery: "Stationery",
  };

  if (title && labels[category]) title.textContent = labels[category];
  const desc = $("#categoryDesc");
  if (desc && descriptions[category]) desc.textContent = descriptions[category];

  const list = PRODUCTS.filter((p) => p.category === category);
  area.innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p class="empty card">No products available in this category.</p>`;
  bindProductActions(area);
}

function initAuth() {
  const login = $("#loginForm");
  const signup = $("#signupForm");
  const userInfo = $("#userInfo");
  if (!login || !signup) return;

  const current = getUser();
  if (current) {
    userInfo.innerHTML = `<p class="success">Logged in as ${current.email}</p>
    <button id="logoutBtn" class="btn btn-muted">Logout</button>`;
    $("#logoutBtn").addEventListener("click", () => {
      localStorage.removeItem("smm_user");
      location.reload();
    });
  }

  // Basic form validation for clean UX.
  function validate(email, password) {
    if (!email.includes("@")) return "Please enter a valid email.";
    if ((password || "").length < 6) return "Password must be at least 6 characters.";
    return "";
  }

  login.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#loginEmail").value.trim();
    const password = $("#loginPassword").value.trim();
    const err = validate(email, password);
    $("#loginError").textContent = err;
    if (err) return;
    storage.set("smm_user", { email });
    location.href = "index.html";
  });

  signup.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#signupEmail").value.trim();
    const password = $("#signupPassword").value.trim();
    const err = validate(email, password);
    $("#signupError").textContent = err;
    if (err) return;
    storage.set("smm_user", { email });
    location.href = "index.html";
  });
}

function initCart() {
  const wrap = $("#cartItems");
  const totalEl = $("#cartTotal");
  if (!wrap || !totalEl) return;

  const render = () => {
    const cart = getCart();
    if (!cart.length) {
      wrap.innerHTML = `<p class="empty">Your cart is empty.</p>`;
      totalEl.textContent = inr(0);
      return;
    }
    const full = cart
      .map((c) => ({ ...c, product: PRODUCTS.find((p) => p.id === c.id) }))
      .filter((x) => x.product);

    wrap.innerHTML = full
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.product.image}" alt="${item.product.name}">
        <div>
          <h4>${item.product.name}</h4>
          <p class="muted">${inr(item.product.price)}</p>
          <div class="qty-wrap">
            <button class="btn btn-muted" data-dec="${item.id}">-</button>
            <strong>${item.qty}</strong>
            <button class="btn btn-muted" data-inc="${item.id}">+</button>
            <button class="btn" style="background: var(--danger); color:#fff;" data-rm="${item.id}">Remove</button>
          </div>
        </div>
        <strong>${inr(item.qty * item.product.price)}</strong>
      </div>
    `
      )
      .join("");

    const total = full.reduce((sum, i) => sum + i.qty * i.product.price, 0);
    totalEl.textContent = inr(total);

    $$("[data-inc]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-inc");
        const data = getCart().map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
        setCart(data);
        render();
      })
    );
    $$("[data-dec]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-dec");
        const data = getCart()
          .map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i))
          .filter((i) => i.qty > 0);
        setCart(data);
        render();
      })
    );
    $$("[data-rm]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-rm");
        const data = getCart().filter((i) => i.id !== id);
        setCart(data);
        render();
      })
    );
  };

  render();
}

function initCheckout() {
  const form = $("#checkoutForm");
  const summary = $("#checkoutSummary");
  if (!form || !summary) return;

  const cart = getCart();
  const items = cart
    .map((c) => ({ ...c, product: PRODUCTS.find((p) => p.id === c.id) }))
    .filter((x) => x.product);
  const total = items.reduce((s, i) => s + i.qty * i.product.price, 0);

  summary.innerHTML = `
    <ul>
      ${items.map((i) => `<li>${i.product.name} x ${i.qty} = ${inr(i.product.price * i.qty)}</li>`).join("")}
    </ul>
    <p><strong>Total: ${inr(total)}</strong></p>
  `;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#fullName").value.trim();
    const address = $("#address").value.trim();
    const phone = $("#phone").value.trim();
    if (!name || !address || phone.length < 10) {
      $("#checkoutMsg").innerHTML = `<p class="error">Please provide valid details.</p>`;
      return;
    }
    setCart([]);
    $("#checkoutMsg").innerHTML = `<p class="success">Order placed successfully. Happy studying!</p>`;
    form.reset();
  });
}

function applySavedTheme() {
  const saved = localStorage.getItem("smm_theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
}

window.addEventListener("DOMContentLoaded", () => {
  applySavedTheme();
  renderNavbar();
  renderFooter();
  updateCartCount();
  initHome();
  initProducts();
  initCategoryPage();
  initProductDetails();
  initFavourites();
  initAuth();
  initCart();
  initCheckout();
});
