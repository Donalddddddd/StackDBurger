/* ===== CART STATE ===== */
let cart = [];

/* =============================================
   RENDER MENU
   ============================================= */
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  const items = filter === 'all'
    ? menuItems
    : menuItems.filter(i => i.category === filter);

  grid.innerHTML = items.map((item, idx) => {
    /*
      Image logic:
      - If item.image is set → show a real <img> tag
      - Otherwise → show the emoji as a fallback
    */
    const imageHTML = item.image
      ? `<img src="${item.image}" alt="${item.name}" loading="lazy" />`
      : `<span class="card-emoji">${item.emoji}</span>`;

    return `
      <div class="burger-card reveal" style="transition-delay:${idx * 0.07}s">
        <div class="card-img">
          ${imageHTML}
          <span class="card-badge ${item.badge}">${item.badgeLabel}</span>
        </div>
        <div class="card-body">
          <div class="card-top">
            <div class="card-name">${item.name}</div>
            <div class="card-rating">⭐ ${item.rating}
              <span style="color:#bbb;font-weight:600;">(${item.reviews})</span>
            </div>
          </div>
          <div class="card-desc">${item.desc}</div>
          <div class="card-bottom">
            <div class="card-price"><span>₱</span>${item.price.toLocaleString()}</div>
            <button
              class="add-to-cart"
              id="btn-${item.id}"
              onclick="addToCart(${item.id})"
            >+ Add</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  initReveal();
}

/* =============================================
   RENDER REVIEWS
   ============================================= */
function renderReviews() {
  const grid = document.getElementById('reviewsGrid');

  // Rating summary card
  const summaryHTML = `
    <div class="rating-summary reveal">
      <div style="font-size:1.1rem;font-weight:800;color:#aaa;text-transform:uppercase;letter-spacing:2px;margin-bottom:0.5rem;">Overall Rating</div>
      <div class="big-rating">4.9</div>
      <div class="big-stars">★★★★★</div>
      <div class="rating-count">Based on 1,547 reviews</div>
      <div class="bar-row" style="margin-top:1.5rem;">
        ${[['5',85],['4',10],['3',3],['2',1],['1',1]].map(([star, pct]) => `
          <div class="bar-line">
            <div class="bar-lbl">${star}</div>
            <div class="bar-track">
              <div class="bar-fill" data-width="${pct}" style="width:0%"></div>
            </div>
            <div class="bar-pct">${pct}%</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Review cards
  const reviewCards = reviews.map((r, i) => {
    /*
      Avatar logic:
      - If avatarImg is set → show a real photo inside the circle
      - Otherwise → show the emoji with background color
    */
    const avatarHTML = r.avatarImg
      ? `<div class="reviewer-avatar"><img src="${r.avatarImg}" alt="${r.name}" /></div>`
      : `<div class="reviewer-avatar" style="background:${r.avatarBg}">${r.avatar}</div>`;

    return `
      <div class="review-card reveal" style="transition-delay:${i * 0.08}s">
        <div class="review-top">
          ${avatarHTML}
          <div class="reviewer-info">
            <div class="reviewer-name">${r.name}</div>
            <div class="reviewer-handle">${r.handle}</div>
          </div>
          <div class="review-date">${r.date}</div>
        </div>
        <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        <div class="review-text">${r.text}</div>
        <div class="review-burger">🍔 ${r.burger}</div>
      </div>
    `;
  }).join('');

  grid.innerHTML = summaryHTML + reviewCards;

  // Animate bars after a short delay (waits for DOM paint)
  setTimeout(animateBars, 900);
  initReveal();
}

function animateBars() {
  document.querySelectorAll('.bar-fill').forEach(bar => {
    bar.style.width = bar.dataset.width + '%';
  });
}

/* =============================================
   CART FUNCTIONS
   ============================================= */
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
  showToast(`${item.emoji} ${item.name} added to order!`);

  // Button feedback
  const btn = document.getElementById('btn-' + id);
  if (btn) {
    btn.textContent = '✓ Added';
    btn.classList.add('added');
    setTimeout(() => {
      btn.textContent = '+ Add';
      btn.classList.remove('added');
    }, 1600);
  }
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
  renderCart();
}

function renderCart() {
  const content = document.getElementById('cartContent');

  if (cart.length === 0) {
    content.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🍔</div>
        <div style="font-weight:800;font-size:1.1rem;">Your cart is empty</div>
        <div style="font-size:0.85rem;max-width:200px;line-height:1.6;color:var(--muted);">Add some burgers from the menu to get started!</div>
      </div>
    `;
    return;
  }

  const subtotal  = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery  = 59;
  const total     = subtotal + delivery;

  content.innerHTML = `
    <div class="cart-items-list">
      ${cart.map(item => `
        <div class="cart-item">
          <div class="ci-emoji">${item.image
            ? `<img src="${item.image}" alt="${item.name}" style="width:52px;height:52px;border-radius:8px;object-fit:cover;">`
            : item.emoji
          }</div>
          <div class="ci-info">
            <div class="ci-name">${item.name}</div>
            <div class="ci-price">₱${(item.price * item.qty).toLocaleString()}</div>
          </div>
          <div class="ci-controls">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
            <button class="remove-btn" onclick="removeItem(${item.id})" title="Remove">🗑</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="cart-foot">
      <div class="cart-subtotal"><span>Subtotal</span><span>₱${subtotal.toLocaleString()}</span></div>
      <div class="cart-subtotal"><span>Delivery fee</span><span>₱${delivery}</span></div>
      <div class="cart-total-row">
        <span>Total</span>
        <span>₱${total.toLocaleString()}</span>
      </div>
      <div class="sample-notice">
        ⚠️ <span>This is a <strong>sample website only</strong>. Orders cannot be placed and no real transactions will occur.</span>
      </div>
      <button class="checkout-disabled" disabled>
        🔒 Checkout (Demo Only)
      </button>
    </div>
  `;
}

function toggleCart() {
  document.getElementById('cartOverlay').classList.toggle('open');
  document.getElementById('cartDrawer').classList.toggle('open');
}

/* =============================================
   TOAST NOTIFICATION
   ============================================= */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* =============================================
   COUNTDOWN TIMER
   ============================================= */
function startCountdown() {
  const end = new Date();
  end.setHours(23, 59, 59, 0);

  function tick() {
    const now  = new Date();
    let diff   = Math.max(0, Math.floor((end - now) / 1000));
    const h    = String(Math.floor(diff / 3600)).padStart(2, '0');
    const m    = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
    const s    = String(diff % 60).padStart(2, '0');
    document.getElementById('cd-h').textContent = h;
    document.getElementById('cd-m').textContent = m;
    document.getElementById('cd-s').textContent = s;
  }
  tick();
  setInterval(tick, 1000);
}

/* =============================================
   PROMO CODE COPY
   ============================================= */
function copyCode() {
  navigator.clipboard?.writeText('STACK10')
    .then(() => showToast('✅ Promo code STACK10 copied!'))
    .catch(() => showToast('Code: STACK10'));
}

/* =============================================
   MENU FILTERS
   ============================================= */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.filter);
  });
});

/* =============================================
   MOBILE MENU
   ============================================= */
function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}
document.getElementById('hamburgerBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

/* =============================================
   SMOOTH SCROLL HELPER
   ============================================= */
function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

/* =============================================
   SCROLL REVEAL
   ============================================= */
function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* =============================================
   VIDEO PLACEHOLDER — hide if real video loads
   ============================================= */
(function () {
  const video = document.getElementById('heroVideo');
  const placeholder = document.getElementById('videoPlaceholder');
  if (!video || !placeholder) return;

  const src = video.querySelector('source')?.getAttribute('src') || '';
  // If src is still the default placeholder text, keep the placeholder visible
  if (!src || src === 'YOUR_VIDEO_FILE.mp4') {
    video.style.display = 'none'; // hide the broken video element
    placeholder.style.display = 'flex';
  } else {
    placeholder.style.display = 'none'; // real video → hide placeholder
    video.style.display = 'block';
  }
})();

/* =============================================
   CUSTOM CURSOR (desktop only)
   ============================================= */
const cursor = document.getElementById('cursor');
if (window.matchMedia('(pointer:fine)').matches) {
  cursor.style.display = 'block';
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX - 9 + 'px';
    cursor.style.top  = e.clientY - 9 + 'px';
  });
  document.querySelectorAll('button, a, .burger-card, .promo-code-box, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(2.5)');
    el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
  });
}

/* =============================================
   CART BUTTON
   ============================================= */
document.getElementById('cartBtn').addEventListener('click', toggleCart);

/* =============================================
   INITIALISE
   ============================================= */
renderMenu();
renderReviews();
startCountdown();
initReveal();
