// Task 4: E-Commerce Landing Page Logic & Cart Engine
function updateThemeUI(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');
  if (themeIcon) themeIcon.innerHTML = theme === 'light' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>' : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  if (themeText) themeText.textContent = theme === 'light' ? 'Light' : 'Dark';
}

window.addEventListener('message', (e) => {
  if (e.data && e.data.theme) updateThemeUI(e.data.theme);
});
const products = [
  { id: 1, name: 'CyberDeck Mechanical Keyboard', category: 'workstation', price: 189, rating: '★★★★★ 4.9', icon: '⌨️', tag: 'BESTSELLER' },
  { id: 2, name: 'AuraSound ANC Headphones', category: 'audio', price: 249, rating: '★★★★★ 4.8', icon: '🎧', tag: 'PREMIUM' },
  { id: 3, name: 'PulseFit Smart Watch Ultra', category: 'wearables', price: 199, rating: '★★★★☆ 4.7', icon: '⌚', tag: 'NEW' },
  { id: 4, name: 'Precision Ergonomic Mouse', category: 'workstation', price: 89, rating: '★★★★★ 4.9', icon: '🖱️', tag: 'POPULAR' },
  { id: 5, name: 'Studio Monitor Speakers', category: 'audio', price: 320, rating: '★★★★★ 5.0', icon: '🔊', tag: 'AUDIO' },
  { id: 6, name: 'MagCharge Power Bank 20k', category: 'accessories', price: 59, rating: '★★★★☆ 4.6', icon: '🔋', tag: 'ESSENTIAL' },
  { id: 7, name: '4K UltraClear Webcam', category: 'workstation', price: 129, rating: '★★★★☆ 4.7', icon: '📷', tag: 'HOT' },
  { id: 8, name: 'Wireless Earbuds Pro', category: 'audio', price: 149, rating: '★★★★★ 4.8', icon: '🎙️', tag: 'NEW' }
];

let cart = [];

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('site_theme') || document.documentElement.getAttribute('data-theme') || 'dark';
  updateThemeUI(savedTheme);

  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      updateThemeUI(next);
      localStorage.setItem('site_theme', next);
    });
  }

  const productsGrid = document.getElementById('productsGrid');
  const searchInput = document.getElementById('searchInput');
  const catButtons = document.querySelectorAll('.cat-btn');
  const cartBtn = document.getElementById('cartBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartTotalAmount = document.getElementById('cartTotalAmount');
  const cartCountBadge = document.getElementById('cartCountBadge');

  // Render Product Cards
  function renderProducts(items) {
    productsGrid.innerHTML = '';
    if (items.length === 0) {
      productsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem;">No products match your search.</div>`;
      return;
    }

    items.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-thumb">
          <span class="product-tag">${product.tag}</span>
          ${product.icon}
        </div>
        <div class="product-details">
          <div class="product-rating">${product.rating}</div>
          <h3 class="product-title">${product.name}</h3>
          <div class="product-price-row">
            <span class="product-price">$${product.price}</span>
            <button class="btn-add-cart" onclick="addToCart(${product.id})">+ Add</button>
          </div>
        </div>
      `;
      productsGrid.appendChild(card);
    });
  }

  // Initial render
  renderProducts(products);

  // Category Filtering
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-cat');
      if (cat === 'all') {
        renderProducts(products);
      } else {
        renderProducts(products.filter(p => p.category === cat));
      }
    });
  });

  // Search Filter
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const filtered = products.filter(p => 
      p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
    );
    renderProducts(filtered);
  });

  // Cart Drawer Toggle
  cartBtn.addEventListener('click', () => cartDrawer.classList.add('open'));
  closeCartBtn.addEventListener('click', () => cartDrawer.classList.remove('open'));

  // Global Add to Cart
  window.addToCart = function(productId) {
    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.qty++;
    } else {
      const p = products.find(prod => prod.id === productId);
      cart.push({ ...p, qty: 1 });
    }
    updateCartUI();
    cartDrawer.classList.add('open');
  };

  window.changeQty = function(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.id !== productId);
    }
    updateCartUI();
  };

  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartCountBadge.textContent = totalCount;
    cartTotalAmount.textContent = `$${totalPrice.toFixed(2)}`;

    if (cart.length === 0) {
      cartItemsList.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 2rem;">Your cart is empty.</div>`;
      return;
    }

    cartItemsList.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-icon">${item.icon}</div>
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">$${item.price} x ${item.qty}</div>
        </div>
        <div class="cart-qty-ctrl">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join('');
  }

  window.checkout = function() {
    if (cart.length === 0) return alert('Your cart is empty!');
    alert('Thank you! Order placed successfully.');
    cart = [];
    updateCartUI();
    cartDrawer.classList.remove('open');
  };
});
