// ══════════════════════════════════════════════════════════
//  PRATIK DISTRIBUIDORA — shared.js
//  Dados, funções e estado compartilhados entre todas as páginas
// ══════════════════════════════════════════════════════════

// ── PRODUTOS ────────────────────────────────────────────────
const ML   = 'https://lista.mercadolivre.com.br/_CustId_270921869';
const SHOP = 'https://shopee.com.br/pratikdist';
const SHEIN = 'https://br.shein.com/store/home?store_code=8927176978';

const PRODUCTS = [
  // ── ENVELOPES DE SEGURANÇA ──────────────────────────────
  {
    id: 1, name: 'Envelope Segurança 15×20cm', cat: 'envelope',
    price: 29.90, qty: '100 unidades', icon: '📦',
    badge: 'hot', stars: 4.8, reviews: 321,
    specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
    vol: [
      { qty: '100 un', unit: 0.30 }, { qty: '250 un', unit: 0.27 },
      { qty: '500 un', unit: 0.24 }, { qty: '1.000 un', unit: 0.21 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 29.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 31.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 30.90, url: SHEIN }
    ]
  },
  {
    id: 2, name: 'Envelope Segurança 20×25cm', cat: 'envelope',
    price: 34.90, qty: '100 unidades', icon: '📦',
    badge: null, stars: 4.8, reviews: 187,
    specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
    vol: [
      { qty: '100 un', unit: 0.35 }, { qty: '250 un', unit: 0.31 },
      { qty: '500 un', unit: 0.28 }, { qty: '1.000 un', unit: 0.25 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 36.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 34.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 35.90, url: SHEIN }
    ]
  },
  {
    id: 3, name: 'Envelope Segurança 20×30cm', cat: 'envelope',
    price: 39.90, qty: '100 unidades', icon: '📬',
    badge: 'hot', stars: 4.8, reviews: 445,
    specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
    vol: [
      { qty: '100 un', unit: 0.40 }, { qty: '250 un', unit: 0.36 },
      { qty: '500 un', unit: 0.32 }, { qty: '1.000 un', unit: 0.28 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 39.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 42.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 41.90, url: SHEIN }
    ]
  },
  {
    id: 4, name: 'Envelope Segurança 26×36cm', cat: 'envelope',
    price: 49.90, qty: '100 unidades', icon: '📬',
    badge: 'sale', stars: 4.8, reviews: 312,
    specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
    vol: [
      { qty: '100 un', unit: 0.50 }, { qty: '250 un', unit: 0.45 },
      { qty: '500 un', unit: 0.40 }, { qty: '1.000 un', unit: 0.35 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 52.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 49.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 51.90, url: SHEIN }
    ]
  },
  {
    id: 5, name: 'Envelope Segurança 30×40cm', cat: 'envelope',
    price: 59.90, qty: '100 unidades', icon: '📬',
    badge: 'hot', stars: 4.8, reviews: 528,
    specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
    vol: [
      { qty: '100 un', unit: 0.60 }, { qty: '250 un', unit: 0.54 },
      { qty: '500 un', unit: 0.48 }, { qty: '1.000 un', unit: 0.42 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 59.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 63.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 61.90, url: SHEIN }
    ]
  },
  {
    id: 6, name: 'Envelope Segurança 32×40cm', cat: 'envelope',
    price: 64.90, qty: '100 unidades', icon: '📬',
    badge: null, stars: 4.8, reviews: 203,
    specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
    vol: [
      { qty: '100 un', unit: 0.65 }, { qty: '250 un', unit: 0.58 },
      { qty: '500 un', unit: 0.52 }, { qty: '1.000 un', unit: 0.46 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 67.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 64.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 66.90, url: SHEIN }
    ]
  },
  {
    id: 7, name: 'Envelope Segurança 40×40cm', cat: 'envelope',
    price: 74.90, qty: '100 unidades', icon: '🛍️',
    badge: null, stars: 4.8, reviews: 178,
    specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
    vol: [
      { qty: '100 un', unit: 0.75 }, { qty: '250 un', unit: 0.67 },
      { qty: '500 un', unit: 0.60 }, { qty: '1.000 un', unit: 0.53 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 74.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 78.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 76.90, url: SHEIN }
    ]
  },
  {
    id: 8, name: 'Envelope Segurança 50×40cm', cat: 'envelope',
    price: 84.90, qty: '100 unidades', icon: '🛍️',
    badge: null, stars: 4.8, reviews: 142,
    specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
    vol: [
      { qty: '100 un', unit: 0.85 }, { qty: '250 un', unit: 0.76 },
      { qty: '500 un', unit: 0.68 }, { qty: '1.000 un', unit: 0.60 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 87.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 84.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 86.90, url: SHEIN }
    ]
  },
  {
    id: 9, name: 'Envelope Segurança 40×60cm', cat: 'envelope',
    price: 94.90, qty: '100 unidades', icon: '🛍️',
    badge: 'new', stars: 4.8, reviews: 89,
    specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
    vol: [
      { qty: '100 un', unit: 0.95 }, { qty: '250 un', unit: 0.85 },
      { qty: '500 un', unit: 0.76 }, { qty: '1.000 un', unit: 0.67 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 97.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 94.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 96.90, url: SHEIN }
    ]
  },
  {
    id: 10, name: 'Envelope Segurança 50×60cm', cat: 'envelope',
    price: 119.90, qty: '100 unidades', icon: '🛍️',
    badge: 'new', stars: 4.8, reviews: 54,
    specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
    vol: [
      { qty: '100 un', unit: 1.20 }, { qty: '1.000 un', unit: 0.95 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 119.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 124.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 121.90, url: SHEIN }
    ]
  },
  // ── SACOS DE LIXO ──────────────────────────────────────
  {
    id: 11, name: 'Saco de Lixo 50 Litros', cat: 'saco',
    price: 18.90, qty: '50 unidades · PEBD', icon: '🗑️',
    badge: null, stars: 4.8, reviews: 203, specs: ['♻️ PEBD'],
    vol: [
      { qty: '50 un', unit: 0.38 }, { qty: '100 un', unit: 0.34 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 18.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 20.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 19.90, url: SHEIN }
    ]
  },
  {
    id: 12, name: 'Saco de Lixo 60 Litros', cat: 'saco',
    price: 22.90, qty: '50 unidades · PEBD', icon: '🗑️',
    badge: null, stars: 4.8, reviews: 167, specs: ['♻️ PEBD'],
    vol: [
      { qty: '50 un', unit: 0.46 }, { qty: '100 un', unit: 0.41 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 24.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 22.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 23.90, url: SHEIN }
    ]
  },
  {
    id: 13, name: 'Saco de Lixo 100 Litros', cat: 'saco',
    price: 32.90, qty: '50 unidades · PEBD', icon: '🗑️',
    badge: 'hot', stars: 4.8, reviews: 389, specs: ['♻️ PEBD'],
    vol: [
      { qty: '50 un', unit: 0.66 }, { qty: '100 un', unit: 0.59 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 32.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 35.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 34.90, url: SHEIN }
    ]
  },
  {
    id: 14, name: 'Saco de Lixo 200 Litros', cat: 'saco',
    price: 44.90, qty: '50 unidades · PEBD', icon: '🗑️',
    badge: null, stars: 4.8, reviews: 134, specs: ['♻️ PEBD'],
    vol: [
      { qty: '50 un', unit: 0.90 }, { qty: '100 un', unit: 0.80 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 47.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 44.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 46.90, url: SHEIN }
    ]
  },
  {
    id: 15, name: 'Saco de Lixo 300 Litros', cat: 'saco',
    price: 64.90, qty: '50 unidades · PEBD', icon: '🗑️',
    badge: 'sale', stars: 4.8, reviews: 98, specs: ['♻️ PEBD'],
    vol: [
      { qty: '50 un', unit: 1.30 }, { qty: '100 un', unit: 1.16 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 64.90, url: ML },
      { id: 'shopee', name: 'Shopee',        price: 68.90, url: SHOP },
      { id: 'shein',  name: 'Shein',         price: 66.90, url: SHEIN }
    ]
  }
];

// ── USUÁRIOS (demo) ──────────────────────────────────────────
const USERS = [
  { id: 1, name: 'Admin Pratik',    email: 'admin@pratik.com.br',  password: 'admin123',  role: 'admin',  company: 'Pratik Distribuidora', phone: '(16) 99999-0001', since: '2020-01-01', orders: 0 },
  { id: 2, name: 'Carlos Vendedor', email: 'carlos@loja.com',      password: '123456',    role: 'client', company: 'Loja do Carlos',       phone: '(11) 98888-1234', since: '2023-06-15', orders: 14 },
  { id: 3, name: 'Ana Marketplace', email: 'ana@marketplace.com',  password: '123456',    role: 'client', company: 'Ana Shop',             phone: '(21) 97777-5678', since: '2024-02-10', orders: 7 }
];

// ── PEDIDOS (demo) ───────────────────────────────────────────
const ORDERS = [
  { id: 'PRT-001', userId: 2, date: '2026-05-01', status: 'entregue',    total: 189.90, items: [{ name: 'Kit 1000 Envelopes Mix', qty: 1, price: 189.90 }] },
  { id: 'PRT-002', userId: 2, date: '2026-04-22', status: 'entregue',    total: 119.80, items: [{ name: 'Envelope Segurança 15×20cm', qty: 2, price: 49.90 }, { name: 'Limpador Multiuso 5L', qty: 1, price: 20.17 }] },
  { id: 'PRT-003', userId: 3, date: '2026-05-05', status: 'processando', total: 59.90,  items: [{ name: 'Envelope Segurança 20×28cm', qty: 1, price: 59.90 }] },
  { id: 'PRT-004', userId: 2, date: '2026-05-06', status: 'enviado',     total: 203.68, items: [{ name: 'Saco E-commerce 30×42cm', qty: 3, price: 67.90 }] },
  { id: 'PRT-005', userId: 3, date: '2026-04-18', status: 'entregue',    total: 50.22,  items: [{ name: 'Desinfetante 5L Floral', qty: 3, price: 16.73 }] }
];

// ── AUTH ─────────────────────────────────────────────────────
const Auth = {
  login(email, password) {
    const user = USERS.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('pratik_user', JSON.stringify(user));
      return user;
    }
    return null;
  },
  logout() {
    localStorage.removeItem('pratik_user');
    window.location.href = 'login.html';
  },
  current() {
    try { return JSON.parse(localStorage.getItem('pratik_user')); } catch { return null; }
  },
  require(role) {
    const u = this.current();
    if (!u) { window.location.href = 'login.html'; return null; }
    if (role && u.role !== role) { window.location.href = 'index.html'; return null; }
    return u;
  }
};

// ── CART ─────────────────────────────────────────────────────
const Cart = {
  get() {
    try { return JSON.parse(localStorage.getItem('pratik_cart')) || {}; } catch { return {}; }
  },
  set(cart) { localStorage.setItem('pratik_cart', JSON.stringify(cart)); },
  add(product) {
    const cart = this.get();
    const key = String(product.id);
    if (!cart[key]) cart[key] = { ...product, cartQty: 0 };
    cart[key].cartQty++;
    this.set(cart);
    return cart[key].cartQty;
  },
  remove(id) {
    const cart = this.get();
    delete cart[String(id)];
    this.set(cart);
  },
  changeQty(id, delta) {
    const cart = this.get();
    const key = String(id);
    if (!cart[key]) return;
    cart[key].cartQty += delta;
    if (cart[key].cartQty <= 0) delete cart[key];
    this.set(cart);
  },
  count() { return Object.values(this.get()).reduce((a, i) => a + i.cartQty, 0); },
  total() { return Object.values(this.get()).reduce((a, i) => a + i.price * i.cartQty, 0); },
  clear() { localStorage.removeItem('pratik_cart'); }
};

// ── UTILIDADES ───────────────────────────────────────────────
function formatBRL(n) { return 'R$ ' + n.toFixed(2).replace('.', ','); }
function formatDate(d) { return new Date(d).toLocaleDateString('pt-BR'); }

function statusBadge(s) {
  const map = {
    entregue:    { label: 'Entregue',    color: '#16A34A', bg: '#DCFCE7' },
    enviado:     { label: 'Enviado',     color: '#0369A1', bg: '#E0F2FE' },
    processando: { label: 'Processando', color: '#D97706', bg: '#FEF3C7' },
    cancelado:   { label: 'Cancelado',   color: '#DC2626', bg: '#FEE2E2' }
  };
  const v = map[s] || map.processando;
  return `<span style="background:${v.bg};color:${v.color};font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;letter-spacing:0.3px">${v.label}</span>`;
}

// Toast global
function showToast(msg, type = 'success') {
  let t = document.getElementById('globalToast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'globalToast';
    t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(30px);background:#18120E;color:#fff;padding:11px 22px;border-radius:8px;font-size:13px;font-weight:600;z-index:9999;transition:all .3s;display:flex;align-items:center;gap:8px;white-space:nowrap;opacity:0;border-left:3px solid #F05A1A;font-family:\'DM Sans\',sans-serif;box-shadow:0 8px 32px rgba(0,0,0,0.2)';
    document.body.appendChild(t);
  }
  t.innerHTML = `<span style="color:${type==='error'?'#EF4444':'#F05A1A'}">${type==='error'?'✕':'✓'}</span> ${msg}`;
  t.style.opacity = '1';
  t.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(30px)'; }, 2600);
}

// Header dinâmico — injeta o nav compartilhado
function injectNav(activePage) {
  const user = Auth.current();
  const cartCount = Cart.count();
  const nav = document.getElementById('sharedNav');
  if (!nav) return;
  nav.innerHTML = `
    <div class="sn-inner">
      <a class="sn-logo" href="index.html" style="display:flex;align-items:center;padding:4px 0">
        <img src="logo.png" alt="Pratik Distribuidora" style="height:38px;width:auto;object-fit:contain;filter:brightness(0) invert(1)">
      </a>
      <div class="sn-links">
        <a href="index.html" class="${activePage==='loja'?'active':''}">🛍️ Loja</a>
        ${user?.role === 'admin' ? `<a href="dashboard.html" class="${activePage==='dash'?'active':''}">📊 Dashboard</a>` : ''}
        ${user ? `<a href="cliente.html" class="${activePage==='cliente'?'active':''}">👤 Minha Conta</a>` : ''}
      </div>
      <div class="sn-actions">
        ${user
          ? `<span class="sn-user">Olá, ${user.name.split(' ')[0]}</span>
             <button class="sn-btn ghost" onclick="Auth.logout()">Sair</button>`
          : `<a href="login.html" class="sn-btn ghost">Entrar</a>`
        }
        <a href="https://wa.me/5511900000000" target="_blank" class="sn-btn primary" style="text-decoration:none">💬 Atacado B2B</a>
      </div>
    </div>`;
}
