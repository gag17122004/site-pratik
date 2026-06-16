// ══════════════════════════════════════════════════════════
//  PRATIK DISTRIBUIDORA — shared.js
//  Dados, funções e estado compartilhados entre todas as páginas
// ══════════════════════════════════════════════════════════

// ── PRODUTOS ────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, name: 'Envelope Segurança 15×20cm', cat: 'ecommerce',
    price: 49.90, qty: '100 unidades', icon: '📦',
    badge: 'hot', stars: 4.9, reviews: 321,
    specs: ['🛡️ Lacre', '🌑 Opaco', '🏗️ Tripla'],
    vol: [
      { qty: '100 un', unit: 0.50 }, { qty: '500 un', unit: 0.45 },
      { qty: '1.000 un', unit: 0.40 }, { qty: '5.000 un', unit: 0.35 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 49.90, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 52.90, url: 'https://shopee.com.br/pratikdist/123456789' },
      { id: 'shein',  name: 'Shein',         price: 51.90, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 2, name: 'Envelope Segurança 20×28cm', cat: 'ecommerce',
    price: 59.90, qty: '100 unidades', icon: '📬',
    badge: 'sale', stars: 4.8, reviews: 187,
    specs: ['🛡️ Lacre', '🌑 Opaco', '🏗️ Tripla'],
    vol: [
      { qty: '100 un', unit: 0.60 }, { qty: '500 un', unit: 0.54 },
      { qty: '1.000 un', unit: 0.48 }, { qty: '5.000 un', unit: 0.42 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 62.90, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 59.90, url: 'https://shopee.com.br/pratikdist/234567890' },
      { id: 'shein',  name: 'Shein',         price: 61.90, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 3, name: 'Saco E-commerce 30×42cm', cat: 'ecommerce',
    price: 67.90, qty: '100 unidades', icon: '🛍️',
    badge: 'hot', stars: 4.9, reviews: 445,
    specs: ['🛡️ Lacre', '🌑 Opaco'],
    vol: [
      { qty: '100 un', unit: 0.68 }, { qty: '500 un', unit: 0.60 },
      { qty: '1.000 un', unit: 0.54 }, { qty: '5.000 un', unit: 0.48 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 67.90, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 71.90, url: 'https://shopee.com.br/pratikdist/345678901' },
      { id: 'shein',  name: 'Shein',         price: 69.90, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 4, name: 'Kit 1000 Envelopes Mix', cat: 'ecommerce',
    price: 189.90, qty: '1000 un. variados', icon: '🎁',
    badge: 'sale', stars: 5.0, reviews: 92,
    specs: ['🔥 Mais vendido'],
    vol: [
      { qty: '1 kit', unit: 0.19 }, { qty: '5 kits', unit: 0.17 },
      { qty: '10 kits', unit: 0.15 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 195.90, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 189.90, url: 'https://shopee.com.br/pratikdist/456789012' },
      { id: 'shein',  name: 'Shein',         price: 192.90, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 5, name: 'Desinfetante 5L Floral', cat: 'limpeza',
    price: 16.73, qty: 'Galão 5 litros', icon: '🧴',
    badge: 'new', stars: 4.7, reviews: 203, specs: [],
    vol: [
      { qty: '1 galão', unit: 16.73 }, { qty: '6 galões', unit: 14.50 },
      { qty: '12 galões', unit: 12.90 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 16.73, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 17.90, url: 'https://shopee.com.br/pratikdist/567890123' },
      { id: 'shein',  name: 'Shein',         price: 17.50, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 6, name: 'Sabonete Hidratante 5L', cat: 'limpeza',
    price: 22.76, qty: 'Galão 5 litros', icon: '🪥',
    badge: null, stars: 4.8, reviews: 156, specs: [],
    vol: [
      { qty: '1 galão', unit: 22.76 }, { qty: '6 galões', unit: 19.90 },
      { qty: '12 galões', unit: 17.50 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 24.90, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 22.76, url: 'https://shopee.com.br/pratikdist/678901234' },
      { id: 'shein',  name: 'Shein',         price: 23.90, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 7, name: 'Limpador Multiuso 5L', cat: 'limpeza',
    price: 20.17, qty: 'Galão 5 litros', icon: '✨',
    badge: 'sale', stars: 4.9, reviews: 289, specs: [],
    vol: [
      { qty: '1 galão', unit: 20.17 }, { qty: '6 galões', unit: 17.80 },
      { qty: '12 galões', unit: 15.90 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 20.17, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 21.90, url: 'https://shopee.com.br/pratikdist/789012345' },
      { id: 'shein',  name: 'Shein',         price: 20.90, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 8, name: 'Caixa Papelão 30×20×15cm', cat: 'embalagens',
    price: 3.49, qty: 'Unidade avulsa', icon: '📫',
    badge: 'new', stars: 4.7, reviews: 97, specs: [],
    vol: [
      { qty: '10 un', unit: 3.49 }, { qty: '50 un', unit: 2.90 },
      { qty: '100 un', unit: 2.50 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 3.49, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 3.79, url: 'https://shopee.com.br/pratikdist/890123456' },
      { id: 'shein',  name: 'Shein',         price: 3.59, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 9, name: 'Saco de Lixo 100L 50un', cat: 'embalagens',
    price: 34.90, qty: '50 unidades reforçado', icon: '🗑️',
    badge: 'hot', stars: 4.8, reviews: 312, specs: [],
    vol: [
      { qty: '1 pct', unit: 34.90 }, { qty: '5 pcts', unit: 29.90 },
      { qty: '10 pcts', unit: 26.90 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 36.90, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 34.90, url: 'https://shopee.com.br/pratikdist/901234567' },
      { id: 'shein',  name: 'Shein',         price: 35.90, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 10, name: 'Lustra Móveis 200ml', cat: 'utilidades',
    price: 5.99, qty: '200ml Lavanda', icon: '🪑',
    badge: 'new', stars: 4.6, reviews: 78, specs: [],
    vol: [
      { qty: '1 un', unit: 5.99 }, { qty: '12 un', unit: 5.20 },
      { qty: '24 un', unit: 4.80 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 5.99, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 6.49, url: 'https://shopee.com.br/pratikdist/012345678' },
      { id: 'shein',  name: 'Shein',         price: 6.20, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 11, name: 'Cloro Ativo Líquido 5L', cat: 'limpeza',
    price: 19.78, qty: 'Galão 5 litros', icon: '🫧',
    badge: null, stars: 4.7, reviews: 134, specs: [],
    vol: [
      { qty: '1 galão', unit: 19.78 }, { qty: '6 galões', unit: 17.50 },
      { qty: '12 galões', unit: 15.90 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 21.90, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 19.78, url: 'https://shopee.com.br/pratikdist/112233445' },
      { id: 'shein',  name: 'Shein',         price: 20.50, url: 'https://br.shein.com/store/home?store_code=8927176978' }
    ]
  },
  {
    id: 12, name: 'Amaciante 5L Classic Blue', cat: 'limpeza',
    price: 12.49, qty: 'Galão 5 litros', icon: '💧',
    badge: 'sale', stars: 4.8, reviews: 201, specs: [],
    vol: [
      { qty: '1 galão', unit: 12.49 }, { qty: '6 galões', unit: 10.90 },
      { qty: '12 galões', unit: 9.50 }
    ],
    platforms: [
      { id: 'ml',     name: 'Mercado Livre', price: 12.49, url: 'https://lista.mercadolivre.com.br/_CustId_270921869' },
      { id: 'shopee', name: 'Shopee',        price: 13.90, url: 'https://shopee.com.br/pratikdist/223344556' },
      { id: 'shein',  name: 'Shein',         price: 13.20, url: 'https://br.shein.com/store/home?store_code=8927176978' }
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
      <a class="sn-logo" href="index.html" id="navLogo">PRATIK <em>Distribuidora</em></a>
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
