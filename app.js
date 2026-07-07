// Initial Mock Database
const INITIAL_PRODUCTS = [
  {
    id: "prod-1",
    title: "Monstera Deliciosa",
    category: "Indoor",
    difficulty: "easy",
    price: 45.00,
    rating: 4.8,
    reviews: 24,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80",
    desc: "A classic statement plant with gorgeous split-leaf fenestrations. Easy to care for and fast growing, it instantly brings a tropical feel to any room.",
    specs: {
      light: "Bright Indirect",
      water: "Every 1-2 Weeks",
      pet: "Toxic to Pets",
      size: "18\"-22\" Tall"
    },
    stock: 12
  },
  {
    id: "prod-2",
    title: "Snake Plant Laurentii",
    category: "Indoor",
    difficulty: "easy",
    price: 25.00,
    rating: 4.9,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80",
    desc: "Famous for its air-purifying capabilities and virtual indestructibility. Featuring upright waxy leaves with gold margins, it thrives on neglect.",
    specs: {
      light: "Low to Bright Direct",
      water: "Every 2-3 Weeks",
      pet: "Toxic to Pets",
      size: "12\"-16\" Tall"
    },
    stock: 25
  },
  {
    id: "prod-3",
    title: "Calathea Orbifolia",
    category: "Indoor",
    difficulty: "medium",
    price: 38.00,
    rating: 4.6,
    reviews: 18,
    image: "https://images.unsplash.com/photo-1616690710400-a16d5466a6c5?auto=format&fit=crop&w=600&q=80",
    desc: "Highly decorative with round, oversized leaves detailed with metallic silver brush strokes. It enjoys moderate indirect light and high humidity.",
    specs: {
      light: "Medium Indirect",
      water: "Weekly (Keep Moist)",
      pet: "Pet Friendly",
      size: "14\"-18\" Tall"
    },
    stock: 8
  },
  {
    id: "prod-4",
    title: "Golden Pothos Hanging",
    category: "Indoor",
    difficulty: "easy",
    price: 18.00,
    rating: 4.9,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1597055181300-e3633a207518?auto=format&fit=crop&w=600&q=80",
    desc: "A rapid-growing, trailing vine with heart-shaped leaves marbled in shades of green and yellow. Perfect for trailing off bookshelves or hanging baskets.",
    specs: {
      light: "Low to Bright Indirect",
      water: "Every 1-2 Weeks",
      pet: "Toxic to Pets",
      size: "8\"-12\" Trailing"
    },
    stock: 30
  },
  {
    id: "prod-5",
    title: "Echeveria Red Rosette",
    category: "Succulents",
    difficulty: "easy",
    price: 12.00,
    rating: 4.7,
    reviews: 12,
    image: "https://images.unsplash.com/photo-1520302873429-196c884d66b4?auto=format&fit=crop&w=600&q=80",
    desc: "A compact, rosette-forming succulent displaying thick waxy leaves with pinkish-red margins. Perfect for sunny window sills and minimal water.",
    specs: {
      light: "Bright Direct Sun",
      water: "Every 3-4 Weeks",
      pet: "Pet Friendly",
      size: "4\"-6\" Wide"
    },
    stock: 18
  },
  {
    id: "prod-6",
    title: "Variegated Monstera Albo",
    category: "Rare",
    difficulty: "advanced",
    price: 145.00,
    rating: 4.9,
    reviews: 7,
    image: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=600&q=80",
    desc: "A highly sought-after botanical treasure featuring large marbled patches of creamy white variegation. Requires stable humidity and skilled care.",
    specs: {
      light: "Bright Indirect",
      water: "Every 1-2 Weeks",
      pet: "Toxic to Pets",
      size: "16\"-20\" Tall"
    },
    stock: 3
  }
];

// App State
let products = JSON.parse(localStorage.getItem('vrd_products')) || INITIAL_PRODUCTS;
let cart = JSON.parse(localStorage.getItem('vrd_cart')) || [];
let salesCount = parseInt(localStorage.getItem('vrd_sales_count')) || 58;
let grossRevenue = parseFloat(localStorage.getItem('vrd_gross_revenue')) || 2482.50;

let currentView = 'shop-view';
let activeFilters = {
  search: '',
  categories: [],
  difficulties: [],
  maxPrice: 150
};
let activeSort = 'popular';
let promoCodeApplied = false;
const PROMO_CODE = 'GREEN20'; // 20% discount

// Current Product being viewed in detail modal
let activeProductDetail = null;

// Checkout Wizard state
let checkoutStep = 1;

// Document Elements
const bodyEl = document.body;
const themeToggleBtn = document.getElementById('theme-toggle');
const cartToggleBtn = document.getElementById('cart-toggle');
const cartSidebarOverlay = document.getElementById('cart-sidebar-overlay');
const closeCartBtn = document.getElementById('close-cart-btn');
const productsContainer = document.getElementById('products-container');
const cartItemsWrapper = document.getElementById('cart-items-wrapper');
const cartBadge = document.getElementById('cart-badge');
const clearFiltersBtn = document.getElementById('clear-filters-btn');

// View Containers
const views = {
  'shop-view': document.getElementById('shop-view'),
  'guides-view': document.getElementById('guides-view'),
  'dash-view': document.getElementById('dash-view')
};

// Nav Triggers
const navItems = document.querySelectorAll('.nav-item, footer a[data-target]');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderProducts();
  updateCartUI();
  setupEventListeners();
  updateDashboardMetrics();
  renderInventoryTable();
});

// --- Theme Management ---
function initTheme() {
  const savedTheme = localStorage.getItem('vrd_theme') || 'light';
  if (savedTheme === 'dark') {
    bodyEl.classList.add('dark-theme');
  } else {
    bodyEl.classList.remove('dark-theme');
  }
}

function toggleTheme() {
  bodyEl.classList.toggle('dark-theme');
  const isDark = bodyEl.classList.contains('dark-theme');
  localStorage.setItem('vrd_theme', isDark ? 'dark' : 'light');
}

// --- Navigation ---
function switchView(targetViewId) {
  Object.keys(views).forEach(viewId => {
    if (viewId === targetViewId) {
      views[viewId].classList.add('active');
    } else {
      views[viewId].classList.remove('active');
    }
  });

  // Update navigation highlighting
  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.getAttribute('data-target') === targetViewId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  currentView = targetViewId;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Special behavior: update dashboard table/stats when entering dashboard
  if (targetViewId === 'dash-view') {
    updateDashboardMetrics();
    renderInventoryTable();
  }
}

// --- Catalog Rendering, Filtering & Sorting ---
function renderProducts() {
  productsContainer.innerHTML = '';
  
  // Apply filtering
  let filtered = products.filter(product => {
    // Search
    if (activeFilters.search && !product.title.toLowerCase().includes(activeFilters.search.toLowerCase()) && !product.desc.toLowerCase().includes(activeFilters.search.toLowerCase())) {
      return false;
    }
    // Category
    if (activeFilters.categories.length > 0 && !activeFilters.categories.includes(product.category)) {
      return false;
    }
    // Difficulty
    if (activeFilters.difficulties.length > 0 && !activeFilters.difficulties.includes(product.difficulty)) {
      return false;
    }
    // Price
    if (product.price > activeFilters.maxPrice) {
      return false;
    }
    return true;
  });

  // Apply sorting
  if (activeSort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (activeSort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (activeSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    // default/popularity (simulated by ID comparison or reviews count)
    filtered.sort((a, b) => b.reviews - a.reviews);
  }

  if (filtered.length === 0) {
    productsContainer.innerHTML = `
      <div class="empty-catalog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="8" y1="12" x2="16" y2="12"></line>
        </svg>
        <h3>No Plants Found</h3>
        <p>Try adjusting your search criteria or filters to explore other plants.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const difficultyBadgeClass = `badge-${product.difficulty}`;
    const difficultyText = product.difficulty.charAt(0).toUpperCase() + product.difficulty.slice(1);
    const stockStatus = product.stock <= 0 ? 'Out of Stock' : (product.stock < 5 ? `Only ${product.stock} left!` : '');

    card.innerHTML = `
      <div class="product-img-container" data-id="${product.id}">
        <span class="product-difficulty badge ${difficultyBadgeClass}">${difficultyText}</span>
        <img src="${product.image}" alt="${product.title}" loading="lazy">
        <div class="product-details-link">Quick View</div>
      </div>
      <div class="product-card-info">
        <span class="product-category-text">${product.category}</span>
        <h3 class="product-title">${product.title}</h3>
        <div class="product-rating">
          <span>★</span>
          <span>${product.rating}</span>
          <span class="rating-count">(${product.reviews})</span>
          ${stockStatus ? `<span style="color: var(--accent-secondary); margin-left: auto; font-size: 0.8rem; font-weight: bold;">${stockStatus}</span>` : ''}
        </div>
        <div class="product-card-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="add-cart-btn" data-id="${product.id}" aria-label="Add to cart" ${product.stock <= 0 ? 'disabled style="background: var(--text-secondary); cursor: not-allowed;"' : ''}>
            <svg viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>
            </svg>
          </button>
        </div>
      </div>
    `;

    // Click handler for card details
    card.querySelector('.product-img-container').addEventListener('click', () => {
      openProductDetail(product.id);
    });

    // Add to cart click handler
    card.querySelector('.add-cart-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(product.id, 1);
    });

    productsContainer.appendChild(card);
  });
}

// --- Cart Management ---
function addToCart(productId, qty) {
  const product = products.find(p => p.id === productId);
  if (!product || product.stock <= 0) return;

  const cartItem = cart.find(item => item.product.id === productId);
  
  if (cartItem) {
    const nextQty = cartItem.quantity + qty;
    if (nextQty <= product.stock) {
      cartItem.quantity = nextQty;
      showToast(`Added ${qty} more ${product.title} to your cart.`);
    } else {
      cartItem.quantity = product.stock;
      showToast(`Limit reached. Maximum stock is ${product.stock}.`);
    }
  } else {
    cart.push({ product, quantity: qty });
    showToast(`Added ${product.title} to your cart.`);
  }

  saveCart();
  updateCartUI();
  
  // Micro-animation trigger on cart badge
  cartBadge.classList.add('animate');
  setTimeout(() => cartBadge.classList.remove('animate'), 300);
}

function updateCartItemQty(productId, delta) {
  const item = cart.find(i => i.product.id === productId);
  if (!item) return;

  const originalProduct = products.find(p => p.id === productId);
  const nextQty = item.quantity + delta;

  if (nextQty <= 0) {
    cart = cart.filter(i => i.product.id !== productId);
  } else if (originalProduct && nextQty <= originalProduct.stock) {
    item.quantity = nextQty;
  } else {
    showToast(`Cannot add more. Max stock available is ${originalProduct.stock}.`);
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.product.id !== productId);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('vrd_cart', JSON.stringify(cart));
}

function updateCartUI() {
  cartItemsWrapper.innerHTML = '';
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.innerText = totalItems;
  cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';

  if (cart.length === 0) {
    cartItemsWrapper.innerHTML = `
      <div class="empty-cart-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
        </svg>
        <p>Your garden cart is empty.</p>
        <button class="btn btn-secondary" style="margin-top: 16px;" id="cart-start-shopping">Start Shopping</button>
      </div>
    `;
    
    document.getElementById('cart-start-shopping')?.addEventListener('click', () => {
      closeCart();
    });

    document.getElementById('cart-subtotal').innerText = '$0.00';
    document.getElementById('cart-shipping').innerText = '$0.00';
    document.getElementById('cart-tax').innerText = '$0.00';
    document.getElementById('cart-total').innerText = '$0.00';
    document.getElementById('discount-row').style.display = 'none';
    return;
  }

  cart.forEach(item => {
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <img src="${item.product.image}" alt="${item.product.title}" class="cart-item-img">
      <div class="cart-item-details">
        <div>
          <h4 class="cart-item-title">${item.product.title}</h4>
          <span class="cart-item-price">$${(item.product.price * item.quantity).toFixed(2)}</span>
        </div>
        <div class="cart-item-quantity">
          <button class="qty-btn" data-id="${item.product.id}" data-action="minus">-</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn" data-id="${item.product.id}" data-action="plus">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-id="${item.product.id}" aria-label="Remove item">
        <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    `;

    // Event listeners
    itemEl.querySelector('.qty-btn[data-action="minus"]').addEventListener('click', () => {
      updateCartItemQty(item.product.id, -1);
    });
    itemEl.querySelector('.qty-btn[data-action="plus"]').addEventListener('click', () => {
      updateCartItemQty(item.product.id, 1);
    });
    itemEl.querySelector('.cart-item-remove').addEventListener('click', () => {
      removeFromCart(item.product.id);
    });

    cartItemsWrapper.appendChild(itemEl);
  });

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  // Shipping: Free if subtotal > $50, otherwise flat $5.99
  const shipping = subtotal >= 50 ? 0 : 5.99;
  
  // Taxes: Simulated 8.25%
  const tax = subtotal * 0.0825;

  let discount = 0;
  const discountRow = document.getElementById('discount-row');
  if (promoCodeApplied) {
    discount = subtotal * 0.20; // 20% discount
    discountRow.style.display = 'flex';
    document.getElementById('cart-discount').innerText = `-$${discount.toFixed(2)}`;
  } else {
    discountRow.style.display = 'none';
  }

  const total = subtotal + shipping + tax - discount;

  document.getElementById('cart-subtotal').innerText = `$${subtotal.toFixed(2)}`;
  document.getElementById('cart-shipping').innerText = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
  document.getElementById('cart-tax').innerText = `$${tax.toFixed(2)}`;
  document.getElementById('cart-total').innerText = `$${total.toFixed(2)}`;
}

function openCart() {
  cartSidebarOverlay.classList.add('open');
}

function closeCart() {
  cartSidebarOverlay.classList.remove('open');
}

// --- Product Detail Modal ---
const detailModal = document.getElementById('product-detail-overlay');
let detailQty = 1;

function openProductDetail(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  activeProductDetail = product;
  detailQty = 1;

  document.getElementById('detail-modal-img').src = product.image;
  document.getElementById('detail-modal-img').alt = product.title;
  
  const badgeEl = document.getElementById('detail-modal-badge');
  badgeEl.className = `product-difficulty badge badge-${product.difficulty}`;
  badgeEl.innerText = product.difficulty.charAt(0).toUpperCase() + product.difficulty.slice(1);

  document.getElementById('detail-modal-category').innerText = product.category;
  document.getElementById('detail-modal-title').innerText = product.title;
  document.getElementById('detail-modal-price').innerText = `$${product.price.toFixed(2)}`;
  document.getElementById('detail-modal-desc').innerText = product.desc;
  
  // Set specs
  document.getElementById('detail-spec-light').innerText = product.specs.light;
  document.getElementById('detail-spec-water').innerText = product.specs.water;
  document.getElementById('detail-spec-pet').innerText = product.specs.pet;
  document.getElementById('detail-spec-size').innerText = product.specs.size;
  
  document.getElementById('detail-qty-val').innerText = detailQty;

  const addBtn = document.getElementById('detail-modal-add-btn');
  if (product.stock <= 0) {
    addBtn.innerText = 'Out of Stock';
    addBtn.disabled = true;
    addBtn.style.background = 'var(--text-secondary)';
    addBtn.style.cursor = 'not-allowed';
  } else {
    addBtn.innerText = 'Add to Cart';
    addBtn.disabled = false;
    addBtn.style.background = '';
    addBtn.style.cursor = '';
  }

  detailModal.classList.add('open');
}

function closeProductDetail() {
  detailModal.classList.remove('open');
  activeProductDetail = null;
}

// --- Checkout Flow (Wizard Modal) ---
const checkoutOverlay = document.getElementById('checkout-overlay');
const checkoutSteps = [
  document.getElementById('checkout-step-1'),
  document.getElementById('checkout-step-2'),
  document.getElementById('checkout-step-3')
];
const stepNavItems = [
  document.getElementById('step-nav-1'),
  document.getElementById('step-nav-2'),
  document.getElementById('step-nav-3')
];
const checkoutBackBtn = document.getElementById('checkout-back-btn');
const checkoutNextBtn = document.getElementById('checkout-next-btn');

function openCheckout() {
  if (cart.length === 0) {
    showToast('Add plants to your cart before checking out.');
    return;
  }
  closeCart();
  checkoutStep = 1;
  updateCheckoutStepUI();
  checkoutOverlay.classList.add('open');
}

function closeCheckout() {
  checkoutOverlay.classList.remove('open');
}

function updateCheckoutStepUI() {
  // Hide all step contents, clear classes
  checkoutSteps.forEach((step, idx) => {
    if (idx === (checkoutStep - 1)) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });

  stepNavItems.forEach((nav, idx) => {
    nav.className = 'step-nav-item';
    if (idx === (checkoutStep - 1)) {
      nav.classList.add('active');
    } else if (idx < (checkoutStep - 1)) {
      nav.classList.add('completed');
    }
  });

  // Calculate checkout totals
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const tax = subtotal * 0.0825;
  let discount = promoCodeApplied ? subtotal * 0.20 : 0;
  const grandTotal = subtotal + shipping + tax - discount;
  document.getElementById('checkout-total-val').innerText = `$${grandTotal.toFixed(2)}`;

  const actionsRow = document.getElementById('checkout-actions-row');
  
  if (checkoutStep === 3) {
    actionsRow.style.display = 'none';
    
    // Receipt generation values
    document.getElementById('success-order-id').innerText = `#VRD-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('success-email').innerText = document.getElementById('ship-email').value || 'gardener@example.com';
    
    // Update admin stats simulator
    grossRevenue += grandTotal;
    salesCount += cart.reduce((sum, item) => sum + item.quantity, 0);

    // Subtract purchased quantities from inventory stock!
    cart.forEach(cartItem => {
      const dbProd = products.find(p => p.id === cartItem.product.id);
      if (dbProd) {
        dbProd.stock = Math.max(0, dbProd.stock - cartItem.quantity);
      }
    });

    localStorage.setItem('vrd_products', JSON.stringify(products));
    localStorage.setItem('vrd_sales_count', salesCount);
    localStorage.setItem('vrd_gross_revenue', grossRevenue.toFixed(2));

    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();
    renderProducts(); // refresh storefront statuses
    updateDashboardMetrics();
    renderInventoryTable();
  } else {
    actionsRow.style.display = 'flex';
    checkoutBackBtn.style.visibility = checkoutStep === 1 ? 'hidden' : 'visible';
    checkoutNextBtn.innerText = checkoutStep === 2 ? 'Place Simulated Order' : 'Continue';
  }
}

function handleCheckoutNext() {
  if (checkoutStep === 1) {
    // Validate Form 1
    const form = document.getElementById('shipping-form');
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    checkoutStep = 2;
    updateCheckoutStepUI();
  } else if (checkoutStep === 2) {
    // Validate Form 2 (simulated credit card verification)
    const cardNum = document.getElementById('pay-card-num').value.replace(/\s+/g, '');
    const expiry = document.getElementById('pay-card-expiry').value;
    const cvv = document.getElementById('pay-card-cvv').value;

    if (cardNum.length < 16) {
      showToast('Please enter a valid credit card number.');
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      showToast('Expiry must be in MM/YY format.');
      return;
    }
    if (cvv.length < 3) {
      showToast('CVV must be 3 or 4 digits.');
      return;
    }

    checkoutStep = 3;
    updateCheckoutStepUI();
  }
}

function handleCheckoutBack() {
  if (checkoutStep > 1) {
    checkoutStep--;
    updateCheckoutStepUI();
  }
}

// --- Admin Panel / Inventory Management ---
function updateDashboardMetrics() {
  document.getElementById('dash-revenue').innerText = `$${grossRevenue.toFixed(2)}`;
  document.getElementById('dash-sales-count').innerText = salesCount;
  document.getElementById('dash-variety-count').innerText = products.length;
  document.getElementById('table-total-indicator').innerText = `${products.length} Items Listed`;
}

function renderInventoryTable() {
  const tbody = document.getElementById('inventory-table-body');
  tbody.innerHTML = '';

  products.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><img src="${p.image}" alt="${p.title}" class="inventory-thumb"></td>
      <td style="font-weight: 600;">${p.title}</td>
      <td>${p.category}</td>
      <td style="font-family: var(--font-heading); font-weight: 700; color: var(--accent-primary);">$${p.price.toFixed(2)}</td>
      <td>
        <span style="font-weight: bold; color: ${p.stock <= 0 ? 'var(--danger-color)' : (p.stock < 5 ? 'var(--accent-secondary)' : 'inherit')}">
          ${p.stock}
        </span>
      </td>
      <td>
        <div class="action-links">
          <span class="action-link action-edit" data-id="${p.id}">Edit</span>
          <span class="action-link action-delete" data-id="${p.id}">Delete</span>
        </div>
      </td>
    `;

    tr.querySelector('.action-edit').addEventListener('click', () => {
      startEditProduct(p.id);
    });

    tr.querySelector('.action-delete').addEventListener('click', () => {
      deleteProduct(p.id);
    });

    tbody.appendChild(tr);
  });
}

function startEditProduct(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;

  document.getElementById('admin-form-title').innerText = 'Edit Listing';
  document.getElementById('edit-product-id').value = p.id;
  document.getElementById('admin-title').value = p.title;
  document.getElementById('admin-category').value = p.category;
  document.getElementById('admin-difficulty').value = p.difficulty;
  document.getElementById('admin-price').value = p.price;
  document.getElementById('admin-stock').value = p.stock;
  document.getElementById('admin-image').value = p.image;
  document.getElementById('admin-description').value = p.desc;

  document.getElementById('admin-form-submit-btn').innerText = 'Update Listing';
  document.getElementById('cancel-edit-btn').style.display = 'inline-block';
  
  // Scroll to edit panel on mobile
  document.querySelector('.sales-log-box').scrollIntoView({ behavior: 'smooth' });
}

function cancelEditProduct() {
  document.getElementById('admin-form-title').innerText = 'Add New Product';
  document.getElementById('edit-product-id').value = '';
  document.getElementById('add-plant-form').reset();
  
  document.getElementById('admin-form-submit-btn').innerText = 'Save Listing';
  document.getElementById('cancel-edit-btn').style.display = 'none';
}

function deleteProduct(id) {
  if (confirm('Are you sure you want to delete this listing from the storefront?')) {
    products = products.filter(p => p.id !== id);
    // Also remove from cart if present
    cart = cart.filter(item => item.product.id !== id);
    
    localStorage.setItem('vrd_products', JSON.stringify(products));
    saveCart();
    
    updateCartUI();
    renderProducts();
    updateDashboardMetrics();
    renderInventoryTable();
    showToast('Product successfully deleted.');
  }
}

function handleAdminFormSubmit(e) {
  e.preventDefault();

  const id = document.getElementById('edit-product-id').value;
  const title = document.getElementById('admin-title').value;
  const category = document.getElementById('admin-category').value;
  const difficulty = document.getElementById('admin-difficulty').value;
  const price = parseFloat(document.getElementById('admin-price').value);
  const stock = parseInt(document.getElementById('admin-stock').value);
  const image = document.getElementById('admin-image').value;
  const desc = document.getElementById('admin-description').value;

  if (id) {
    // Editing existing product
    const p = products.find(prod => prod.id === id);
    if (p) {
      p.title = title;
      p.category = category;
      p.difficulty = difficulty;
      p.price = price;
      p.stock = stock;
      p.image = image;
      p.desc = desc;
      showToast(`${title} updated successfully.`);
    }
  } else {
    // Add new product
    const newId = `prod-${Date.now()}`;
    const newProduct = {
      id: newId,
      title,
      category,
      difficulty,
      price,
      stock,
      image,
      desc,
      rating: 5.0,
      reviews: 0,
      specs: {
        light: "Medium Indirect",
        water: "Weekly",
        pet: "Pet Friendly",
        size: "12\"-16\" Tall"
      }
    };
    products.push(newProduct);
    showToast(`${title} added to store catalog.`);
  }

  localStorage.setItem('vrd_products', JSON.stringify(products));
  cancelEditProduct();
  
  renderProducts();
  updateDashboardMetrics();
  renderInventoryTable();
}

// --- Event Listeners Setup ---
function setupEventListeners() {
  // Theme toggle click
  themeToggleBtn.addEventListener('click', toggleTheme);

  // Cart Drawer open/close
  cartToggleBtn.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartSidebarOverlay.addEventListener('click', (e) => {
    if (e.target === cartSidebarOverlay) closeCart();
  });

  // Switch Views click
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const target = item.getAttribute('data-target') || 'shop-view';
      switchView(target);
      closeCart();
      closeCheckout();
    });
  });

  document.getElementById('logo-link').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('shop-view');
  });

  document.getElementById('hero-guide-btn').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('guides-view');
  });

  // Search & Filters inputs
  const searchInput = document.getElementById('search-bar');
  searchInput.addEventListener('input', (e) => {
    activeFilters.search = e.target.value;
    renderProducts();
  });

  const sortSelect = document.getElementById('sort-select');
  sortSelect.addEventListener('change', (e) => {
    activeSort = e.target.value;
    renderProducts();
  });

  // Checkbox Filters
  const catCheckboxes = document.querySelectorAll('input[name="cat-filter"]');
  catCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      activeFilters.categories = Array.from(catCheckboxes)
        .filter(c => c.checked)
        .map(c => c.value);
      renderProducts();
    });
  });

  const careCheckboxes = document.querySelectorAll('input[name="care-filter"]');
  careCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      activeFilters.difficulties = Array.from(careCheckboxes)
        .filter(c => c.checked)
        .map(c => c.value);
      renderProducts();
    });
  });

  // Price slider
  const priceSlider = document.getElementById('price-range');
  const priceMaxText = document.getElementById('price-max-val');
  priceSlider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    activeFilters.maxPrice = val;
    priceMaxText.innerText = `$${val}`;
    renderProducts();
  });

  // Quick categories badges in hero
  const quickCatCards = document.querySelectorAll('.quick-cat-card');
  quickCatCards.forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.getAttribute('data-category');
      
      // Uncheck all category checkboxes first
      catCheckboxes.forEach(cb => cb.checked = false);
      
      // Find corresponding checkbox, check it and trigger event
      const targetCheckbox = Array.from(catCheckboxes).find(cb => cb.value === cat);
      if (targetCheckbox) {
        targetCheckbox.checked = true;
        activeFilters.categories = [cat];
      }
      
      // Scroll smoothly to catalog catalog-start
      document.getElementById('catalog-start').scrollIntoView({ behavior: 'smooth' });
      renderProducts();
    });
  });

  // Clear filters
  clearFiltersBtn.addEventListener('click', () => {
    searchInput.value = '';
    activeFilters.search = '';
    
    catCheckboxes.forEach(cb => cb.checked = false);
    activeFilters.categories = [];
    
    careCheckboxes.forEach(cb => cb.checked = false);
    activeFilters.difficulties = [];
    
    priceSlider.value = 150;
    priceMaxText.innerText = '$150';
    activeFilters.maxPrice = 150;
    
    renderProducts();
  });

  // Product detail qty controls
  document.getElementById('detail-qty-minus').addEventListener('click', () => {
    if (detailQty > 1) {
      detailQty--;
      document.getElementById('detail-qty-val').innerText = detailQty;
    }
  });

  document.getElementById('detail-qty-plus').addEventListener('click', () => {
    if (activeProductDetail && detailQty < activeProductDetail.stock) {
      detailQty++;
      document.getElementById('detail-qty-val').innerText = detailQty;
    } else {
      showToast(`Cannot select more. Limit is ${activeProductDetail.stock}.`);
    }
  });

  document.getElementById('detail-modal-add-btn').addEventListener('click', () => {
    if (activeProductDetail) {
      addToCart(activeProductDetail.id, detailQty);
      closeProductDetail();
    }
  });

  // Detail Modal Close triggers
  document.getElementById('close-detail-modal-btn').addEventListener('click', closeProductDetail);
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) closeProductDetail();
  });

  // Cart Promo Code Application
  document.getElementById('promo-btn').addEventListener('click', () => {
    const input = document.getElementById('promo-input').value.trim().toUpperCase();
    if (input === PROMO_CODE) {
      promoCodeApplied = true;
      showToast('Promo code applied! 20% discount added.');
      updateCartUI();
    } else if (input === '') {
      showToast('Please enter a code.');
    } else {
      showToast('Invalid promo code.');
    }
  });

  // Cart checkout button
  document.getElementById('trigger-checkout-btn').addEventListener('click', openCheckout);

  // Checkout Wizard navigation
  checkoutBackBtn.addEventListener('click', handleCheckoutBack);
  checkoutNextBtn.addEventListener('click', handleCheckoutNext);
  
  document.getElementById('success-home-btn').addEventListener('click', () => {
    closeCheckout();
    switchView('shop-view');
  });

  // Add/Edit inventory form submit
  document.getElementById('add-plant-form').addEventListener('submit', handleAdminFormSubmit);
  document.getElementById('cancel-edit-btn').addEventListener('click', cancelEditProduct);
  document.getElementById('open-add-plant-modal').addEventListener('click', () => {
    cancelEditProduct();
    document.querySelector('.sales-log-box').scrollIntoView({ behavior: 'smooth' });
  });

  // Auto credit-card format formatting in checkout
  document.getElementById('pay-card-num').addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '');
    let formatted = '';
    for (let i = 0; i < val.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += val[i];
    }
    e.target.value = formatted;
  });

  document.getElementById('pay-card-expiry').addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length >= 2) {
      e.target.value = val.slice(0, 2) + '/' + val.slice(2, 4);
    } else {
      e.target.value = val;
    }
  });

  // Header scroll appearance
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// --- Toast Notifications Utility ---
function showToast(message) {
  // Check if a toast container exists, create one if not
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.position = 'fixed';
    container.style.bottom = '24px';
    container.style.right = '24px';
    container.style.zIndex = '9999';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '10px';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'glass';
  toast.style.padding = '12px 24px';
  toast.style.borderRadius = 'var(--radius-md)';
  toast.style.border = '1px solid var(--border-color)';
  toast.style.color = 'var(--text-primary)';
  toast.style.boxShadow = 'var(--hover-shadow)';
  toast.style.fontSize = '0.9rem';
  toast.style.fontWeight = '600';
  toast.style.animation = 'fadeIn 0.3s ease-out';
  toast.style.pointerEvents = 'auto';
  toast.innerText = message;

  container.appendChild(toast);

  // Fade out and remove toast after 3 seconds
  setTimeout(() => {
    toast.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 3000);
}
