// C18 — Estado da aplicação, regras comerciais (demonstrativas) e navegação.
(function () {
  if (window.C18S) return;
  const D = window.C18Data;
  const KEY = 'c18-ecommerce-demo-v1';
  // ===== Regras comerciais centralizadas (DEMONSTRATIVAS e configuráveis) =====
  const RULES = {
    pixPercent: 5,               // desconto Pix sobre mercadorias (após look e cupom), não incide no frete
    maxInstallments: 10, minInstallment: 30,
    look: { type: 'percent', value: 10, requireAll: true, label: '10% no look completo (regra demonstrativa)' },
    freeShippingFrom: 299.9,
    shipping: { standard: 14.9, standardOut: 29.9, express: 19.9, expressCutoff: 16 },
    reservationHours: 24,
    pointsPerReal: 1,
    // Ordem de aplicação: 1) preço promocional do produto → 2) desconto de look → 3) cupom → 4) frete → 5) Pix (só mercadorias)
  };
  const brl = v => 'R$ ' + (Math.round(v * 100) / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const inst = (v) => { const n = Math.max(1, Math.min(RULES.maxInstallments, Math.floor(v / RULES.minInstallment))); return { n, value: v / n, text: n > 1 ? 'ou ' + n + 'x de ' + brl(v / n) + ' sem juros' : 'à vista' }; };
  const norm = s => (s || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const off = p => p.listPrice && p.listPrice > p.price ? Math.round((1 - p.price / p.listPrice) * 100) : 0;
  const isLaunch = p => p.ageDays <= 14 || (p.badges || []).includes('Lançamento');

  function fresh() {
    return { v: 1, route: { name: 'home', params: {} }, cart: [], coupon: null, favs: ['p7', 'p3'], savedLooks: ['l2'], user: null, newUser: false,
      addresses: D.customer.addresses.slice(), orders: D.seedOrders.slice(), reservations: [], exchanges: [{ id: 'TR-DEMO-0192', order: 'C18-DEMO-48213', pid: 'p3', reason: 'Tamanho maior', mode: 'store', store: 's1', status: 'approved', date: '18/11/2026' }],
      recent: ['bermuda waffle', 'vans'], checkout: { step: 0, guestEmail: '', fulfillment: 'delivery', cep: '', addressId: 'a1', shipOpt: 'std', storeId: null, payment: 'card', installments: 1, outcome: 'approved', whatsapp: true },
      points: D.customer.points, lookRule: Object.assign({}, RULES.look) };
  }
  let S; try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { S = fresh(); }
  if (!S || S.v !== 1) S = fresh();
  const ui = { bagDrawer: null, toasts: [], mobile: window.innerWidth < 1024, searchOpen: false, menuOpen: false };
  const subs = new Set();
  let ver = 0; const cache = { card: new Map(), look: new Map() };
  const emit = () => { ver++; cache.card.clear(); cache.look.clear(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} subs.forEach(f => { try { f(); } catch (e) { console.error(e); } }); };
  window.addEventListener('resize', () => { const m = window.innerWidth < 1024; if (m !== ui.mobile) { ui.mobile = m; emit(); } });

  // ===== Navegação =====
  function go(name, params) { S.route = { name, params: params || {} }; ui.bagDrawer = null; ui.searchOpen = false; ui.menuOpen = false; emit(); try { window.scrollTo(0, 0); document.scrollingElement && (document.scrollingElement.scrollTop = 0); } catch (e) {} }
  const toast = (text, tone, action) => { const id = Math.random(); ui.toasts = [...ui.toasts, { id, text, tone: tone || 'success', action }]; emit(); setTimeout(() => { ui.toasts = ui.toasts.filter(t => t.id !== id); emit(); }, 4000); };

  // ===== Catálogo =====
  const P = D.byId;
  function stockOf(pid, size) { const p = P(pid); if (!p || p.stock === 'out') return 'out'; if (!size) return p.stock; const s = p.sizes.find(x => x.label === size); if (!s || !s.available) return 'out'; return s.low ? 'low' : p.stock; }
  function filterProducts(f) {
    f = f || {}; const q = norm(f.q);
    let list = D.products.filter(p => {
      if (q) { const hay = norm([p.name, p.brand, p.category, p.dept, p.gender, ...(p.styles || []), ...(p.collections || []).map(c => (D.collections.find(x => x.id === c) || {}).title)].join(' ')); if (!q.split(/\s+/).every(w => hay.includes(w.replace(/s$/, '')))) return false; }
      if (f.dept && p.dept !== f.dept) return false;
      if (f.gender && f.gender.length && !f.gender.some(g => p.gender === g || p.gender === 'Unissex')) return false;
      if (f.category && f.category.length && !f.category.includes(p.category)) return false;
      if (f.brand && f.brand.length && !f.brand.includes(p.brand)) return false;
      if (f.size && f.size.length && !p.sizes.some(s => s.available && f.size.includes(s.label))) return false;
      if (f.color && f.color.length && !p.colors.some(c => f.color.includes(c.label))) return false;
      if (f.maxPrice && p.price > f.maxPrice) return false;
      if (f.promo && !off(p)) return false;
      if (f.launch && !isLaunch(p)) return false;
      if (f.collection && f.collection.length && !p.collections.some(c => f.collection.includes(c))) return false;
      if (f.style && f.style.length && !p.styles.some(s => f.style.includes(s))) return false;
      if (f.inStore && !D.stores.some(s => D.storeStock(p.id, s.id) > 0)) return false;
      if (f.pickupStore && D.storeStock(p.id, f.pickupStore) === 0) return false;
      if (f.available && p.stock === 'out') return false;
      return true;
    });
    const sorts = { new: (a, b) => a.ageDays - b.ageDays, best: (a, b) => b.sold - a.sold, 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price, discount: (a, b) => off(b) - off(a), rating: (a, b) => b.rating - a.rating };
    if (sorts[f.sort]) list = list.slice().sort(sorts[f.sort]); else list = list.slice().sort((a, b) => (a.stock === 'out') - (b.stock === 'out') || (b.image ? 1 : 0) - (a.image ? 1 : 0));
    return list;
  }
  function search(qr) {
    const q = norm(qr).trim(); if (!q) return { products: [], looks: [], cats: [], brands: [], collections: [] };
    const has = s => norm(s).includes(q) || q.split(/\s+/).every(w => norm(s).includes(w.replace(/s$/, '')));
    return { products: filterProducts({ q: qr }), looks: D.looks.filter(l => has([l.title, l.style, l.occasion, l.trend, l.concept].join(' '))),
      cats: [...new Set(D.products.map(p => p.category))].filter(has), brands: D.brands.filter(b => has(b.name)), collections: D.collections.filter(c => has(c.title + ' ' + c.sub)) };
  }

  // ===== Looks =====
  const lookById = id => D.looks.find(l => l.id === id);
  function lookTotals(items, nPieces) { // items: [{product, included}]
    const inc = items.filter(i => i.included && i.product.stock !== 'out');
    const subtotal = inc.reduce((a, i) => a + i.product.price, 0); const list = inc.reduce((a, i) => a + (i.product.listPrice || i.product.price), 0);
    const r = S.lookRule; const need = r.requireAll ? nPieces : (r.minItems || 3);
    const eligible = r.type !== 'none' && inc.length >= need;
    const disc = eligible ? (r.type === 'percent' ? subtotal * r.value / 100 : Math.min(r.value, subtotal)) : 0;
    const total = subtotal - disc;
    return { count: inc.length, subtotal, list, disc, total, saved: list - total, eligible, missing: Math.max(0, need - inc.length), inst: inst(total) };
  }

  // ===== Sacola =====
  const uid = () => Math.random().toString(36).slice(2, 9);
  function addToCart(pid, size, color, qty, silent) {
    const p = P(pid); const ex = S.cart.find(i => i.pid === pid && i.size === size && i.color === color && !i.group);
    if (ex) ex.qty = Math.min(5, ex.qty + (qty || 1)); else S.cart.push({ key: uid(), pid, size, color, qty: qty || 1 });
    if (!silent) { ui.bagDrawer = { items: [{ pid, size, color }] }; }
    emit();
  }
  function addLook(lookId, items) { // items: [{pid,size,color}]
    const group = uid(); const look = lookById(lookId);
    items.forEach(i => S.cart.push({ key: uid(), pid: i.pid, size: i.size, color: i.color, qty: 1, group, lookId, lookTitle: look.title, lookPieces: look.pieces.length }));
    ui.bagDrawer = { items, look: look.title }; emit();
  }
  const removeItem = key => { S.cart = S.cart.filter(i => i.key !== key); emit(); };
  const removeGroup = g => { S.cart = S.cart.filter(i => i.group !== g); emit(); };
  const setQty = (key, q) => { const i = S.cart.find(x => x.key === key); if (i) { i.qty = q; emit(); } };
  const setVariant = (key, patch) => { const i = S.cart.find(x => x.key === key); if (i) { Object.assign(i, patch); emit(); } };
  function replaceItem(key, pid) { const i = S.cart.find(x => x.key === key); if (i) { const p = P(pid); i.pid = pid; i.size = (p.sizes.find(s => s.available) || {}).label; i.color = p.colors[0].label; emit(); } }

  function totals(opts) {
    opts = opts || {}; const cart = S.cart;
    const lines = cart.map(i => ({ ...i, p: P(i.pid) }));
    const merch = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
    const listTotal = lines.reduce((a, l) => a + (l.p.listPrice || l.p.price) * l.qty, 0);
    const productSavings = listTotal - merch;
    const groups = {}; lines.filter(l => l.group).forEach(l => { (groups[l.group] = groups[l.group] || { id: l.group, lookId: l.lookId, title: l.lookTitle, pieces: l.lookPieces, lines: [] }).lines.push(l); });
    let lookDisc = 0; const r = S.lookRule;
    Object.values(groups).forEach(g => { const sub = g.lines.reduce((a, l) => a + l.p.price, 0); const need = r.requireAll ? g.pieces : (r.minItems || 3); g.subtotal = sub; g.eligible = r.type !== 'none' && g.lines.length >= need; g.missing = Math.max(0, need - g.lines.length); g.disc = g.eligible ? (r.type === 'percent' ? sub * r.value / 100 : Math.min(r.value, sub)) : 0; lookDisc += g.disc; });
    // Cupom
    let couponDisc = 0, couponError = null, freeShip = false; const c = S.coupon && D.coupons.find(x => x.code === S.coupon);
    if (c) {
      const base = c.stackLook ? merch - lookDisc : lines.filter(l => !l.group || !groups[l.group].eligible).reduce((a, l) => a + l.p.price * l.qty, 0);
      if (merch - lookDisc < c.min) couponError = 'Este cupom vale para compras acima de ' + brl(c.min) + '.';
      else if (c.type === 'percent') { couponDisc = base * c.value / 100; if (!c.stackLook && lookDisc > 0) couponError = base > 0 ? 'Cupom aplicado só nas peças fora de looks com desconto (não acumula).' : 'Este cupom não acumula com o desconto do look.'; }
      else if (c.type === 'fixed') couponDisc = Math.min(c.value, base);
      else if (c.type === 'shipping') freeShip = true;
    }
    const afterDisc = merch - lookDisc - couponDisc;
    let shipping = opts.shipping != null ? opts.shipping : null; if (shipping != null && opts.shipKind === 'standard' && (freeShip || afterDisc >= RULES.freeShippingFrom)) shipping = 0;
    const total = afterDisc + (shipping || 0);
    const pixDisc = opts.payment === 'pix' ? afterDisc * RULES.pixPercent / 100 : 0;
    const final = total - pixDisc;
    const count = lines.reduce((a, l) => a + l.qty, 0);
    return { lines, groups: Object.values(groups), merch, listTotal, productSavings, lookDisc, couponDisc, coupon: c, couponError, freeShip, shipping, total, pixDisc, final, saved: productSavings + lookDisc + couponDisc + pixDisc, count, inst: inst(final), pixTotal: afterDisc * (1 - RULES.pixPercent / 100) + (shipping || 0) };
  }
  function applyCoupon(code) {
    const c = D.coupons.find(x => x.code === (code || '').trim().toUpperCase());
    if (!c) return 'Cupom inválido. Confira o código e tente de novo.';
    if (c.expired) return 'Este cupom expirou em ' + c.expires + '.';
    if (c.club && !S.user) return 'Cupom exclusivo do Clube C18. Entre na sua conta para usar.';
    S.coupon = c.code; emit(); return null;
  }
  // ===== Frete / omnichannel =====
  function quote(cepRaw) {
    const cep = (cepRaw || '').replace(/\D/g, '');
    if (cep.length < 8) return { error: 'Digite os 8 números do CEP.' };
    if (cep.startsWith('00000')) return { error: 'Não encontramos esse CEP. Confira os números.' };
    if (cep[0] === '9') return { error: 'Ainda não entregamos neste CEP (simulação de CEP não atendido). Que tal retirar em uma loja?', notServed: true };
    const rj = cep[0] === '2'; const baixada = /^2(5|6)/.test(cep) || /^21/.test(cep);
    const h = new Date().getHours(); const before = h < RULES.shipping.expressCutoff;
    const opts = [{ id: 'std', kind: 'standard', label: 'Entrega convencional', eta: rj ? 'Em até 5 dias úteis' : 'Em até 10 dias úteis', price: rj ? RULES.shipping.standard : RULES.shipping.standardOut }];
    if (baixada) opts.push({ id: 'exp', kind: 'express', label: 'Entrega expressa a partir da loja', eta: before ? 'Hoje, até 21h' : 'Amanhã, até 14h', price: RULES.shipping.express, note: 'Pedidos até ' + RULES.shipping.expressCutoff + 'h · prazo simulado' });
    return { cep: cepRaw, opts, express: baixada, region: baixada ? 'Baixada Fluminense / Rio (área de expressa demo)' : rj ? 'Estado do RJ' : 'Outros estados' };
  }
  function storeCheck(storeId, lines) { // valida se a loja tem todos os itens
    const miss = lines.filter(l => D.storeStock(l.pid, storeId, l.size) < l.qty);
    return { ok: miss.length === 0, missing: miss };
  }
  const storeById = id => D.stores.find(s => s.id === id);
  function pickupEta(storeId) { const s = storeById(storeId); return s.prepHours <= 2 ? 'Hoje, em até 2h após a confirmação' : s.prepHours <= 4 ? 'Hoje, em até 4h após a confirmação' : 'Amanhã, a partir das 10h'; }

  // ===== Pedidos =====
  const STEPS = { delivery: ['Pedido recebido', 'Pagamento confirmado', 'Em preparação', 'Enviado', 'Entregue'], pickup: ['Pedido recebido', 'Pagamento confirmado', 'Em preparação', 'Disponível para retirada', 'Retirado'] };
  function placeOrder() {
    const ck = S.checkout; const q = ck.fulfillment === 'delivery' ? quote(ck.cep || (S.addresses.find(a => a.id === ck.addressId) || {}).cep) : null;
    const opt = q && q.opts ? (q.opts.find(o => o.id === ck.shipOpt) || q.opts[0]) : null;
    const t = totals({ shipping: ck.fulfillment === 'pickup' ? 0 : opt ? opt.price : 0, shipKind: opt ? opt.kind : null, payment: ck.payment });
    const n = 'C18-DEMO-' + String(50000 + Math.floor(Math.random() * 49999));
    const addr = S.addresses.find(a => a.id === ck.addressId);
    const pending = ck.payment === 'pix' || ck.outcome === 'pending';
    const order = { id: n, date: new Date().toLocaleDateString('pt-BR'), created: Date.now(), status: pending ? 0 : 1, method: ck.fulfillment, store: ck.storeId, pickupCode: 'RET-' + (1000 + Math.floor(Math.random() * 8999)),
      payment: ck.payment === 'pix' ? 'Pix' : 'Cartão de crédito · ' + ck.installments + 'x', pixPending: ck.payment === 'pix', items: t.lines.map(l => ({ pid: l.pid, size: l.size, color: l.color, qty: l.qty, price: l.p.price, look: l.lookTitle || null })),
      shipping: t.shipping || 0, shipLabel: ck.fulfillment === 'pickup' ? 'Retirar na loja' : opt ? opt.label : '', discount: t.lookDisc + t.couponDisc + t.pixDisc, lookDisc: t.lookDisc, couponDisc: t.couponDisc, pixDisc: t.pixDisc, coupon: S.coupon, total: t.final,
      address: addr ? addr.street + ' · ' + addr.city : '', eta: ck.fulfillment === 'pickup' ? pickupEta(ck.storeId) : opt ? opt.eta : '', email: S.user ? S.user.email : ck.guestEmail || 'visitante@exemplo.com', whatsapp: ck.whatsapp, points: Math.round(t.final * RULES.pointsPerReal) };
    S.orders = [order, ...S.orders]; S.cart = []; S.coupon = null; S.checkout.step = 0; if (S.user) S.points += 0; emit(); return order;
  }
  function advanceOrder(id) { const o = S.orders.find(x => x.id === id); if (o && o.status < 4) { o.status++; if (o.status >= 1) o.pixPending = false; if (o.status === 4 && S.user) S.points += o.points || 0; emit(); } }
  function confirmPix(id) { const o = S.orders.find(x => x.id === id); if (o) { o.pixPending = false; o.status = Math.max(1, o.status); emit(); } }

  // ===== Favoritos / looks salvos / sessão =====
  const toggleFav = pid => { const on = S.favs.includes(pid); S.favs = on ? S.favs.filter(x => x !== pid) : [...S.favs, pid]; emit(); toast(on ? 'Removido dos favoritos' : 'Salvo nos favoritos', 'neutral', on ? null : { label: 'Ver favoritos', onClick: () => go('account', { tab: 'favs' }) }); };
  const toggleLook = lid => { const on = S.savedLooks.includes(lid); S.savedLooks = on ? S.savedLooks.filter(x => x !== lid) : [...S.savedLooks, lid]; emit(); toast(on ? 'Look removido dos salvos' : 'Look salvo na sua conta', 'neutral'); };
  const login = () => { S.user = Object.assign({}, D.customer); S.newUser = false; emit(); };
  const signup = (name, email) => { S.user = { name: name || 'Cliente Novo', first: (name || 'Cliente').split(' ')[0], email: email || 'novo@exemplo.com', cpf: '000.000.000-00', phone: '(21) 90000-0000', tier: 'base', since: '2026' }; S.newUser = true; S.points = 100; S.orders = S.orders.filter(o => o.created); S.addresses = []; emit(); };
  const logout = () => { S.user = null; emit(); };
  const reset = () => { const keepMobile = ui.mobile; S = fresh(); ui.bagDrawer = null; ui.toasts = []; ui.mobile = keepMobile; emit(); toast('Dados da demonstração reiniciados', 'neutral'); };

  // ===== View models compartilhados =====
  function card(p) { if (!p) return {}; const hit = cache.card.get(p.id); if (hit) return hit; const v = card0(p); cache.card.set(p.id, v); return v; }
  function card0(p) {
    const o = off(p); const fav = S.favs.includes(p.id);
    return { ...p, hasImg: !!p.image, noImg: !p.image, concept: p.imageOrigin === 'conceptual', off: o, hasOff: o > 0, offText: '-' + o + '%', priceText: brl(p.price), listText: p.listPrice ? brl(p.listPrice) : '', pixText: brl(p.price * (1 - RULES.pixPercent / 100)), instText: inst(p.price).text,
      out: p.stock === 'out', inStock: p.stock !== 'out', low: p.stock === 'low', storeOnly: p.stock === 'store-only', launch: isLaunch(p), excl: (p.badges || []).includes('Exclusivo C18'),
      swatches: p.colors.slice(0, 4), colorsText: p.colors.length + (p.colors.length === 1 ? ' cor' : ' cores'), fav, favIcon: fav ? 'heart-filled' : 'heart', favLabel: (fav ? 'Remover dos favoritos: ' : 'Adicionar aos favoritos: ') + p.name,
      ratingText: p.rating.toFixed(1).replace('.', ','), open: () => go('product', { id: p.id }), onFav: e => { e && e.stopPropagation && e.stopPropagation(); toggleFav(p.id); },
      quick: e => { e && e.stopPropagation && e.stopPropagation(); go('product', { id: p.id, pick: 1 }); } };
  }
  function lookCard(l) { if (!l) return {}; const hit = cache.look.get(l.id); if (hit) return hit; const v = lookCard0(l); cache.look.set(l.id, v); return v; }
  function lookCard0(l) {
    const items = l.pieces.map(x => ({ product: P(x[0]), included: true })); const t = lookTotals(items, l.pieces.length);
    const saved = S.savedLooks.includes(l.id);
    return { ...l, hasPhoto: !!l.photo, noPhoto: !l.photo, thumbs: l.pieces.map(x => card(P(x[0]))), collage: l.pieces.slice(0, 4).map(x => card(P(x[0]))), nPieces: l.pieces.length + ' peças', totalText: brl(t.total), subText: brl(t.subtotal), savedText: brl(t.saved), hasSave: t.saved > 0,
      fromText: 'Look completo por ' + brl(t.total), saved, saveIcon: saved ? 'heart-filled' : 'heart', open: () => go('look', { id: l.id }), onSave: e => { e && e.stopPropagation && e.stopPropagation(); toggleLook(l.id); }, collTitle: (D.collections.find(c => c.id === l.collection) || {}).title, hasCreator: !!l.creator };
  }
  function bagLine(l) {
    const p = l.p; const c = card(p); const vs = stockOf(p.id, l.size); const im = D.imgFor(p, l.color);
    return { ...c, image: im, hasImg: !!im, noImg: !im, concept: !!im && p.imageOrigin === 'conceptual', imageAlt: D.altFor(p, l.color), key: l.key, qty: l.qty, size: l.size, color: l.color, inLook: !!l.group, notLook: !l.group, totalText: brl(p.price * l.qty), hasList: !!p.listPrice, listTotalText: p.listPrice ? brl(p.listPrice * l.qty) : '',
      sizeOpts: p.sizes.map(s => ({ value: s.label, label: s.label + (s.available ? '' : ' — esgotado'), disabled: !s.available })), colorOpts: p.colors.map(x => ({ value: x.label, label: x.label, disabled: x.available === false })),
      setSize: v => setVariant(l.key, { size: v }), setColor: v => setVariant(l.key, { color: v }), setQty: v => setQty(l.key, v), remove: () => { removeItem(l.key); toast(l.group ? 'Peça removida do look. Desconto recalculado.' : 'Produto removido da sacola', 'neutral'); },
      err: vs === 'out' ? 'Variante indisponível: escolha outro tamanho ou remova' : '', hasErr: vs === 'out', lowStock: vs === 'low', lookTitle: l.lookTitle };
  }
  window.C18S = { bagLine, D, RULES, get S() { return S; }, ui, subscribe: f => { subs.add(f); return () => subs.delete(f); }, emit, go, toast, brl, inst, norm, off, isLaunch, P, stockOf, filterProducts, search, lookById, lookTotals,
    addToCart, addLook, removeItem, removeGroup, setQty, setVariant, replaceItem, totals, applyCoupon, quote, storeCheck, storeById, pickupEta, STEPS, placeOrder, advanceOrder, confirmPix,
    toggleFav, toggleLook, get ver() { return ver; }, login, signup, logout, reset, card, lookCard, uid };
})();
