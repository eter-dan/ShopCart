// =====================
// PRODUCTS DATA
// =====================
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 120,
    image: "images/JBL Headphones.jfif",
    rating: 4,
    category: "audio",
    originalPrice: 120,
    discountPrice: 80,
    deal: true,
    description:
      "use technologies like Bluetooth (most common) or radio frequency (RF) to connect to audio sources without physical cables",
  },
  {
    id: 2,
    name: "Apple Smart Watch",
    price: 200,
    image: "images/apple-watch.jfif",
    rating: 5,
    category: "accessorys",
    deal: false,
    description:
      "a wearable, wrist-mounted computer that mimics the functions of a smartphone, usually via a touchscreen, and connects to mobile devices",
  },
  {
    id: 3,
    name: "Apple iPad Pro- Tab",
    price: 999,
    image: "images/Apple iPad Pro.jfif",
    rating: 4,
    category: "phones",
    originalPrice: 200,
    discountPrice: 120,
    deal: true,
    description:
      "a premium, ultra-thin tablet featuring the blazing-fast M4/M5 chip, offering immense power for creative professionals and power users",
  },
  {
    id: 4,
    name: "Hp Laptop - Hp Elite ",
    price: 1200,
    image: "images/download (10).jfif",
    rating: 3,
    category: "laptops",
    deal: false,
    description:
      "offer a diverse range of reliable, stylish, and high-performance computers for consumers, professionals, and gamers, featuring Intel/AMD processors, SSD storage, and Windows 11",
  },
  {
    id: 5,
    name: "PlayStation 5- Gaming",
    price: 799,
    image: "images/download (12).jfif",
    rating: 5,
    originalPrice: 799,
    discountPrice: 560,
    category: "gaming",
    deal: true,
    description:
      "a cutting-edge home gaming console featuring an ultra-high-speed SSD for near-instant load times, integrated I/O for custom game design, and powerful processing",
  },
  {
    id: 6,
    name: "Nokia 3310 - Nokia Brick",
    price: 50,
    image:
      "images/🚀 Let’s Introduce Nokia Minima2100 just arrived with 12GB RAM & 108 MP Camera 📷 8500mAh battery 🔋.jfif",
    rating: 2,
    category: "phones",
    deal: false,
    description:
      "a reimagined, iconic feature phone featuring a 2.4-inch curved, sunlight-readable display, a 2MP camera, and remarkable battery life lasting up to a month on standby",
  },
  {
    id: 7,
    name: "JBL Speakers -Wireless",
    price: 300,
    image: "images/JBL PartyBox Encore Essential 2 Portable Party Speaker.jfif",
    rating: 4,
    originalPrice: 300,
    discountPrice: 200,
    category: "audio",
    deal: true,
    description:
      "powerful, full-spectrum sound featuring deep bass, proprietary drivers, and durable, waterproof designs suitable for any environment",
  },
  {
    id: 8,
    name: "Iphone Power bank",
    price: 80,
    image: "images/iphonepowerbank.jfif",
    rating: 3,
    category: "accessorys",
    deal: false,
    description:
      "a portable, compact external battery designed to recharge Apple devices via MagSafe wireless connectivity or Lightning/USB-C cables",
  },
  {
    id: 9,
    name: "KIT PEN DRIVE-hard drive",
    price: 150,
    image:
      "images/KIT 5 PEN DRIVE 16GB CRUZER BLADE Z50 _ SDCZ50-016G-B35.jfif",
    rating: 4,
    originalPrice: 150,
    discountPrice: 90,
    category: "accessorys",
    deal: true,
    description:
      "Often available in varied capacities, commonly ranging from 8GB to 128GB per unit, or up to 1TB.",
  },
  {
    id: 10,
    name: "IPhone Air - 17 series",
    price: 1200,
    image: "images/E voi cosa ne pensate dell'iPhone 17 Air_.jfif",
    rating: 5,
    category: "phones",
    deal: false,
    description:
      "a groundbreaking, ultra-thin smartphone designed to be the thinnest in Apple history. ",
  },
  {
    id: 11,
    name: "Timber Land Boots",
    price: 250,
    image: "images/Timber land.jfif",
    rating: 4,
    originalPrice: 250,
    discountPrice: 150,
    category: "accessorys",
    deal: true,
    description:
      " a renowned American outdoor lifestyle brand founded in 1952, globally recognized for its durable, waterproof yellow leather boots introduced in 1973",
  },
  {
    id: 12,
    name: "JBL-Wireless Earbuds",
    price: 150,
    image:
      "images/Premium Wireless Earbuds _ Deep Bass Bluetooth Earphones _ Stylish Black TWS.jfif",

    rating: 4,
    originalPrice: 150,
    discountPrice: 100,
    category: "audio",
    deal: true,
    description:
      "compact, portable audio devices worn inside the ear to provide personal sound for music, calls, and podcasts",
  },

  {
    id: 13,
    name: "Wireless Earbuds- Pink ",
    price: 100,
    image: "images/img_earbudPink.jfif",
    rating: 4,
    originalPrice: 100,
    discountPrice: 59,
    category: "audio",
    description:
      "compact, portable audio devices worn inside the ear to provide personal sound for music, calls, and podcasts",
    deal: true,
  },
];

// =====================
// CART (LOCAL STORAGE)
// =====================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const desktop = document.getElementById("cart-count");
  const mobile = document.getElementById("mobile-cart-count");

  if (desktop) desktop.textContent = count;
  if (mobile) mobile.textContent = count;
}

// =====================
// ADD TO CART
// =====================
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);

  if (product) {
    const finalPrice = product.deal ? product.discountPrice : product.price;
    const existingProduct = cart.find((item) => item.id === productId);

    if (existingProduct) {
      existingProduct.qty += 1;
    } else {
      cart.push({ ...product, price: finalPrice, qty: 1 });
    }

    saveCart();
    updateCartCount();
    showNotification();
  }
}

function addToCartAndGoCart(productId) {
  addToCart(productId);

  window.location.href = "cart.html";
}
// =====================
// REMOVE FROM CART
// =====================
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  loadCart();
}

// =====================
// INCREASE QTY
// =====================

function increaseQty(index) {
  cart[index].qty++;
  saveCart();
  loadCart();
  updateCartCount();
}

// =====================
// DECREASE QTY
// =====================

function decreaseQty(index) {
  if (cart[index].qty > 1) {
    cart[index].qty--;
  } else {
    cart.splice(index, 1);
  }

  saveCart();
  loadCart();
  updateCartCount();
}

// =====================
// DISPLAY PRODUCTS
// =====================
function displayProducts() {
  const productsContainer = document.getElementById("products-container");

  if (!productsContainer) return;

  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.dataset.category = product.category;
    card.dataset.price = product.price;

    card.innerHTML = `
      <a href="product.html?name=${encodeURIComponent(product.name)}">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
      </a>

      <div class="rating">${"⭐".repeat(product.rating)}</div>

      <p>$${product.price}</p>
      
      

      <button onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    `;

    productsContainer.appendChild(card);
  });
  updateFavoriteIcons();
}

// =====================
// PRODUCT DETAILS PAGE
// =====================
const productPage = document.getElementById("product-details");

if (productPage) {
  const params = new URLSearchParams(window.location.search);
  const productName = params.get("name");

  const product = products.find((p) => p.name === productName);

  if (product) {
    productPage.innerHTML = `
  <div class="product-details-container">

      <div class="product-image">
      
          <img src="${product.image}" alt="${product.name}">
      </div>

      <div class="product-info">
          <h1>${product.name}</h1>

          

          

          <p class="description">
            ${product.description}
          </p>
          <div class="rating">
              ${"⭐".repeat(product.rating)}
          </div>

          <p class="price">
           ${
             product.deal
               ? `<span class="new-price">$${product.discountPrice}</span>
           <span class="old-price">$${product.originalPrice}</span>`
               : `$${product.price}`
           }
          </p>
          
          <button onclick="addToCartAndGoCart(${product.id})">
            Add To Cart 🛒
          </button>
          <button  onclick="addToFavorites(${product.id})">Favorite ❤️</button>

      </div>

  </div>
`;
  } else {
    productPage.innerHTML = "<p>Product not found</p>";
  }
}

// =====================
// CART PAGE
// =====================
function loadCart() {
  const container = document.getElementById("cart-items");
  if (!container) return;

  container.innerHTML = "";
  let total = 0;
  //show messgae if cart is empty
  if (cart.length === 0) {
    container.innerHTML = `
<div class="empty-cart">
   <h2>Your Cart Is Empty</h2>
   <p>Add some products to your cart.</p>
   <a href="index.html" class="shop-btn">Start Shopping</a>

</div>
`;

    const totalElement = document.getElementById("total-price");
    if (totalElement) {
      totalElement.textContent = "Total: $0";
    }
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    //add classs so CSS can style each cart products

    div.classList.add("cart-item");
    div.classList.add("qty");

    div.innerHTML = `
      <img src="${item.image}" width="80">
      
      <div >
        <h3>${item.name}</h3>
       <p class ="price-tag">Price: $${item.price}</p>
       <p class ="sub-total" >Subtotal: $${item.price * item.qty}</p>

        <button onclick="decreaseQty(${index})">-</button>
        <button><span>${item.qty}</span></button>
        <button class ="incBtn" onclick="increaseQty(${index})">+</button>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
      
    `;

    container.appendChild(div);
  });

  const totalElement = document.getElementById("total-price");
  if (totalElement) {
    totalElement.textContent = "Total: $" + total;
  }
}

// =====================
// PAGE LOAD
// =====================
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  loadCart();
  displayProducts();
  loadDeliveryCart();
  checkLogin();
});

// =====================
// MOBILE MENU
// =====================
const menuIcon = document.querySelector(".menu");
const navLinks = document.querySelector(".nav-links");

if (menuIcon && navLinks) {
  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!menuIcon.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove("active");
    }
  });
}

window.removeFromCart = removeFromCart;
window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.addToCart = addToCart;

//====================
//CHECK OUT ALERT
//====================
const checkoutBtn = document.getElementById("checkout-btn");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    const loggedIn = localStorage.getItem("loggedIn");

    if (!loggedIn) {
      alert("Please login before checkout");
      window.location.href = "login.html";
      return;
    }

    window.location.href = "Delivery.html";
  });
}

// =====================
// SEARCH PRODUCTS -DSK
// =====================

// =====================
// SEARCH PRODUCTS - UNIFIED (Desktop + Mobile)
// =====================

function setupSearch(inputId, dropdownId) {
  const input = document.getElementById(inputId);
  const dropdown = document.getElementById(dropdownId);

  if (!input || !dropdown) return;

  input.addEventListener("input", function () {
    const value = input.value.toLowerCase().trim();

    dropdown.innerHTML = "";

    if (value === "") {
      dropdown.style.display = "none";
      return;
    }

    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(value),
    );

    if (filtered.length === 0) {
      dropdown.innerHTML = `<div class="search-item"><span>No results found</span></div>`;
    } else {
      filtered.forEach((product) => {
        const item = document.createElement("div");
        item.classList.add("search-item");
        item.innerHTML = `
          <img src="${product.image}" alt="${product.name}">
          <span>${product.name}</span>
        `;
        item.addEventListener("click", () => {
          window.location.href =
            "product.html?name=" + encodeURIComponent(product.name);
        });
        dropdown.appendChild(item);
      });
    }

    dropdown.style.display = "block";
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", function (e) {
    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });
}

// Initialize both search bars
setupSearch("search-input", "search-dropdown"); // Desktop
setupSearch("mobile-search", "mobile-search-dropdown"); // Mobile & Tablet

// =========================
// ADDED TO FAV-NOTIFICATION
// =========================
function showFavoriteNotification(message) {
  const notification = document.getElementById("favorite-notification");

  if (notification) {
    notification.textContent = message;
    notification.style.display = "block";

    setTimeout(() => {
      notification.style.display = "none";
    }, 2000);
  }
}

// =====================
// NOTIFICATION
// =====================

function showNotification() {
  const notification = document.getElementById("cart-notification");

  if (notification) {
    notification.style.display = "block";

    setTimeout(() => {
      notification.style.display = "none";
    }, 2000);
  }
}

// =====================
// FILTER PRODUCTS
// =====================
function filterProducts(category) {
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    const match = category === "all" || card.dataset.category === category;

    if (match) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// SORT PRODUCTS
const sortSelect = document.getElementById("sortProducts");

if (sortSelect) {
  sortSelect.addEventListener("change", function () {
    const container = document.querySelector("#products-container");
    const products = Array.from(container.querySelectorAll(".product-card"));

    if (this.value === "low") {
      products.sort((a, b) => {
        return a.dataset.price - b.dataset.price;
      });
    } else if (this.value === "high") {
      products.sort((a, b) => {
        return b.dataset.price - a.dataset.price;
      });
    }

    products.forEach((product) => container.appendChild(product));
  });
}

// =====================
// DELIVERY PAGE CART
// =====================

function loadDeliveryCart() {
  const container = document.getElementById("delivery-cart-items");
  if (!container) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  container.innerHTML = "";

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.qty;

    const div = document.createElement("div");

    div.innerHTML = `
      <p>${item.name} (x${item.qty}) - $${item.price * item.qty}</p>
    `;

    container.appendChild(div);
  });

  const totalElement = document.getElementById("delivery-total");

  if (totalElement) {
    totalElement.textContent = "Total: $" + total;
  }

  updateDeliveryTotal();
}

//======================
// ADD DELIVERY PRICES
//======================
const deliveryFees = {
  standard: 5,
  express: 15,
  pickup: 0,
};

const deliverySelect = document.getElementById("delivery-method");

if (deliverySelect) {
  deliverySelect.addEventListener("change", updateDeliveryTotal);
}

function updateDeliveryTotal() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const deliveryType = deliverySelect.value;

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.qty;
  });

  total += deliveryFees[deliveryType];

  const totalElement = document.getElementById("delivery-total");

  if (totalElement) {
    totalElement.textContent = "Total: $" + total;
  }
}

// =====================
// PLACE ORDER
// =====================

const deliveryForm = document.querySelector(".delivery-box");

if (deliveryForm) {
  deliveryForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value.trim();

    const paymentMethod = document.querySelector(
      'input[name="payment"]:checked',
    );

    if (name === "" || phone === "" || address === "" || city === "") {
      alert("Please fill in all delivery details");
      return;
    }

    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    alert("Order placed successfully using " + paymentMethod.value);

    // clear cart
    localStorage.removeItem("cart");

    // redirect to homepage
    window.location.href = "index.html";
  });
}

// =====================
// PROFILE ICON CONTROL
// =====================

const profileLink = document.getElementById("profile-link");

if (profileLink) {
  profileLink.addEventListener("click", function (e) {
    e.preventDefault();

    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn) {
      window.location.href = "profile.html";
    } else {
      window.location.href = "login.html";
    }
  });
}

// ===============================
// SIGN UP
// ===============================

function signupUser(event) {
  event.preventDefault();
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  const user = {
    name: name,
    email: email,
    password: password,
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Account created successfully!");

  window.location.href = "login.html";
}

// ===============================
// LOGIN
// ===============================

function loginUser(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (!savedUser) {
    alert("No account found");
    return;
  }

  if (email === savedUser.email && password === savedUser.password) {
    alert("Login successful");

    localStorage.setItem("loggedIn", "true");

    window.location.href = "profile.html";
  } else {
    alert("Invalid email or password");
  }
}

// =====================
// LOGIN STATUS (only protect profile page)
// =====================

if (window.location.pathname.includes("profile.html")) {
  const loggedIn = localStorage.getItem("loggedIn");

  if (!loggedIn) {
    window.location.href = "login.html";
  }
}

// =====================
// LOGOUT
// =====================

const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedIn");

    alert("Logged out successfully");

    window.location.href = "profile.html";
  });
}

// =================
// SHOW NAME AND EMAIL
// ==================
const welcomeUser = document.getElementById("welcome-user");
const userEmail = document.getElementById("user-email");

if (welcomeUser) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    welcomeUser.textContent = "Welcome, " + user.name;
    userEmail.textContent = user.email;
  }
}

// =================
// DEALS
// =================
const dealsContainer = document.getElementById("dealsContainer");

if (dealsContainer) {
  const dealProducts = products.filter((product) => product.deal === true);

  dealProducts.forEach((product) => {
    const percent = Math.round(
      ((product.originalPrice - product.discountPrice) /
        product.originalPrice) *
        100,
    );

    dealsContainer.innerHTML += `

<div class="deal-product-card">
<a href="product.html?name=${encodeURIComponent(product.name)}">

<span class="discount-badge">-${percent}%</span>

<img src="${product.image}" alt="${product.name}">
</a>

<h3>${product.name}</h3>
<div class="rating">${"⭐".repeat(product.rating)}</div>

<p class="price">
<span class="new-price">$${product.discountPrice}</span><br>
<span class="old-price">$${product.originalPrice}</span>
</p>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

`;
  });
}

// ============
// FAVOURITES
// ============

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function addToFavorites(id) {
  const product = products.find((p) => p.id === id);

  const existing = favorites.find((p) => p.id === id);

  if (existing) {
    // remove if already favorited
    favorites = favorites.filter((p) => p.id !== id);
    showFavoriteNotification("Removed from favorites 💔");
  } else {
    favorites.push(product);
    showFavoriteNotification("Added to favorites ❤️");
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));

  updateFavoriteIcons();
  loadFavorites();
}

// FUNCTION FOR FAVORITES
function updateFavoriteIcons() {
  const favButtons = document.querySelectorAll(".fav-btn");

  favButtons.forEach((btn) => {
    const productId = btn.getAttribute("onclick").match(/\d+/)[0];

    const isFavorite = favorites.some((p) => p.id == productId);

    if (isFavorite) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}
// DISPLAY FAVORITES
function loadFavorites() {
  const favoritesContainer = document.getElementById("favoritesContainer");

  if (!favoritesContainer) return;

  favoritesContainer.innerHTML = "";
  favoritesContainer.classList.remove("empty");

  // CHECK IF EMPTY
  if (favorites.length === 0) {
    favoritesContainer.classList.add("empty");
    favoritesContainer.innerHTML = `

    <div class="no-favorites">

       
      <h2>❤️ No Favorites Yet</h2>
      <p>Products you add to favorites will appear here.</p>

      <a href="index.html" class="browse-btn">
        Browse Products
      </a>

    </div>

    `;
    return;
  }

  // SHOW FAVORITES
  favorites.forEach((product) => {
    favoritesContainer.innerHTML += `

    
<div class="product-card-fav">
<a href="product.html?name=${encodeURIComponent(product.name)}">


<img src="${product.image}" alt="${product.name}">
</a>

<h3>${product.name}</h3>

<div class="rating">${"⭐".repeat(product.rating)}</div>

          <p class="price">
           ${
             product.deal
               ? `<span class="new-price">$${product.discountPrice}</span>
           <span class="old-price">$${product.originalPrice}</span>`
               : `$${product.price}`
           }
          </p>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

<button onclick="addToFavorites(${product.id})">
Remove
</button>

</div>

`;
  });
}

loadFavorites();
