/* ===== DATA ===== */
const WHATSAPP = '5514997993931';

const CATEGORIES = [
  { id: 'lanches', label: '🍔 Lanches', emoji: '🍔' },
  { id: 'pasteis', label: '🥐 Pastéis', emoji: '🥐' },
  { id: 'porcoes', label: '🍟 Porções', emoji: '🍟' },
  { id: 'refrigerantes', label: '🥤 Refrigerantes', emoji: '🥤' },
  { id: 'sucos', label: '🧃 Sucos', emoji: '🧃' },
  { id: 'cervejas', label: '🍺 Cervejas', emoji: '🍺' }
];

const ADDONS = {
  lanches: [
    { name: 'Ovo', price: 3 }, { name: 'Mussarela', price: 7 }, { name: 'Presunto', price: 7 },
    { name: 'Bacon', price: 8 }, { name: 'Calabresa', price: 8 }, { name: 'Catupiry', price: 10 },
    { name: 'Cheddar', price: 10 }, { name: 'Salsicha', price: 4 }, { name: 'Hambúrguer', price: 5 },
    { name: 'Pão Francês', price: 3 }, { name: 'Frango', price: 8 }, { name: 'Alcatra', price: 12 }
  ],
  pasteis: [
    { name: 'Catupiry', price: 9 }, { name: 'Cheddar', price: 9 }, { name: 'Milho', price: 5 },
    { name: 'Bacon', price: 9 }, { name: 'Frango', price: 9 }
  ],
  porcoes: [
    { name: 'Queijo', price: 15 }, { name: 'Cheddar', price: 15 }, { name: 'Catupiry', price: 15 }
  ]
};

const POPULAR = ['X-Bacon', 'X-Tudo', 'Big Belo Família', 'Pastel Guloso'];

const PROMOS = [
  { day: 1, dayName: 'Segunda', name: 'X-Bacon', price: 29.90 },
  { day: 2, dayName: 'Terça', name: 'X-Salada', price: 23.90 },
  { day: 3, dayName: 'Quarta', name: 'X-Egg', price: 23.90 }
];

const MENU = {
  lanches: [
    { name: 'Simples', price: 20, desc: 'Pão, salsicha, vinagrete, milho, ketchup, maionese, mostarda, bacon e batata palha' },
    { name: 'Especial', price: 24, desc: 'Pão, salsicha, vinagrete, milho, ketchup, maionese, mostarda, queijo e batata palha' },
    { name: 'Dogão', price: 28, desc: 'Pão, salsicha, vinagrete, milho, ketchup, maionese, mostarda, queijo, bacon, calabresa, ovo e batata palha' },
    { name: 'Dog Dog', price: 35, desc: 'Pão, 2 salsichas, hambúrguer, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, calabresa, ovo e batata palha' },
    { name: 'X-Salada', price: 27, desc: 'Pão, hambúrguer, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, bacon, batata palha e alface' },
    { name: 'X-Bacon', price: 31, desc: 'Pão, hambúrguer, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, bacon, batata palha e alface' },
    { name: 'X-Egg', price: 28, desc: 'Pão, hambúrguer, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, ovo e batata palha' },
    { name: 'X-Egg Bacon', price: 35, desc: 'Pão, hambúrguer, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, bacon, ovo, batata palha e alface' },
    { name: 'X-Egg Bacon Triplo', price: 38, desc: 'Pão, milho, ketchup, maionese, mostarda, presunto, queijo, bacon, ovo, batata palha e alface' },
    { name: 'X-Burguer Triplo', price: 29, desc: 'Pão, 3 hambúrgueres, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, bacon, batata palha e alface' },
    { name: 'X-Frango', price: 30, desc: 'Pão, frango, milho, ketchup, maionese, mostarda, presunto, queijo, bacon, batata palha e alface' },
    { name: 'X-Galo', price: 36, desc: 'Pão, frango desfiado, presunto, queijo, bacon, catupiry, batata palha e alface' },
    { name: 'X-Calabresa', price: 30, desc: 'Pão, hambúrguer, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, calabresa, batata palha e alface' },
    { name: 'Misto Quente', price: 17, desc: 'Pão, presunto e queijo' },
    { name: 'X-Tudo', price: 40, desc: 'Pão, hambúrguer, milho, ketchup, maionese, mostarda, presunto, queijo, salsicha, calabresa, frango, ovo, batata palha e alface' },
    { name: 'Americano', price: 42, desc: 'Pão francês, alcatra, tomate rodela, presunto, queijo, ovo e alface' },
    { name: 'X-Burguer', price: 22, desc: 'Pão, hambúrguer, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo e batata palha' },
    { name: 'Belo', price: 45, desc: 'Pão especial, 2 hambúrgueres, 2 salsichas, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, bacon, calabresa, frango, ovo, batata palha e alface' },
    { name: 'Guloso do Belo', price: 49, desc: 'Pão especial, 2 hambúrgueres, 2 salsichas, 2 ovos, frango, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, calabresa, bacon e catupiry' },
    { name: 'Big Belo Salada', price: 85, desc: 'Pão especial, 4 hambúrgueres, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, bacon, batata palha e alface' },
    { name: 'Big Belo Família', price: 95, desc: 'Pão especial, 4 hambúrgueres, 4 ovos, 4 salsichas, frango, calabresa, vinagrete, milho, ketchup, maionese, mostarda, presunto, queijo, bacon, batata palha e alface' },
    { name: 'X-Costela', price: 39, desc: 'Hambúrguer de costela, presunto, queijo, tomate rodela, molho barbecue, bacon e alface' },
    { name: 'X-Kaká', price: 38, desc: 'Pão, 3 hambúrgueres, catupiry, bacon, presunto, queijo e batata palha e alface' },
    { name: 'Omelete de Frango', price: 35, desc: '3 ovos, frango desfiado, vinagrete, milho, queijo, bacon e catupiry' },
    { name: 'Omelete de Calabresa', price: 35, desc: '3 ovos, calabresa, vinagrete, milho, queijo, bacon e catupiry' },
    { name: 'Omelete do Belo', price: 40, desc: '3 ovos, frango desfiado, bacon, vinagrete, milho, queijo, cheddar e catupiry' },
    { name: 'Omelete de Presunto e Queijo', price: 32, desc: '3 ovos, vinagrete, presunto, queijo e bacon' }
  ],
  pasteis: [
    { name: 'Pastel de Carne', price: 20, desc: 'Pastel recheado com carne moída temperada' },
    { name: 'Pastel de Carne c/ Queijo', price: 22, desc: 'Pastel de carne com queijo derretido' },
    { name: 'Pastel de Frango e Milho', price: 20, desc: 'Pastel de frango desfiado com milho' },
    { name: 'Pastel de Frango, Milho e Catupiry', price: 24, desc: 'Frango, milho e catupiry cremoso' },
    { name: 'Pastel de Pizza', price: 18, desc: 'Recheio estilo pizza com queijo e tomate' },
    { name: 'Pastel de Queijo', price: 20, desc: 'Pastel recheado com queijo derretido' },
    { name: 'Pastel Três Queijos', price: 26, desc: 'Mussarela, provolone e catupiry' },
    { name: 'Pastel de Brócolis, Bacon c/ Queijo ou Catupiry', price: 25, desc: 'Brócolis com bacon e queijo ou catupiry' },
    { name: 'Pastel de Calabresa c/ Queijo ou Catupiry', price: 25, desc: 'Calabresa com queijo ou catupiry' },
    { name: 'Pastel de Frango c/ Bacon e Catupiry', price: 27, desc: 'Frango desfiado, bacon e catupiry' },
    { name: 'Pastel Guloso', price: 35, desc: 'Carne, frango, calabresa, bacon, milho, ovo, catupiry, presunto, queijo, cheddar e tomate' },
    { name: 'Pastel de Nutela', price: 25, desc: 'Pastel doce recheado com Nutella' },
    { name: 'Pastel de Doce de Leite', price: 22, desc: 'Pastel doce recheado com doce de leite' }
  ],
  porcoes: [
    { name: 'Torre de Batata', price: 88, desc: 'Porção inteira de batata torre', sizes: null },
    { name: 'Batata Frita', price: 38, desc: 'Batata frita crocante', sizes: { meia: 38, inteira: 45 } },
    { name: 'Batata Frita c/ Bacon', price: 46, desc: 'Batata frita com bacon', sizes: { meia: 46, inteira: 52 } },
    { name: 'Batata Frita c/ Bacon e Cheddar', price: 50, desc: 'Batata frita com bacon e cheddar', sizes: { meia: 50, inteira: 59 } },
    { name: 'Batata Frita c/ Cheddar ou Catupiry', price: 43, desc: 'Batata frita com cheddar ou catupiry', sizes: { meia: 43, inteira: 50 } },
    { name: 'Batata Frita c/ Calabresa', price: 63, desc: 'Batata frita com calabresa', sizes: { meia: 63, inteira: 75 } },
    { name: 'Calabresa', price: 53, desc: 'Porção de calabresa acebolada', sizes: { meia: 53, inteira: 68 } },
    { name: 'Frango', price: 53, desc: 'Porção de frango frito', sizes: { meia: 53, inteira: 68 } },
    { name: 'Açaí', price: 35, desc: 'Banana, morango, leite condensado, leite Ninho e granola', sizes: null }
  ],
  refrigerantes: [
    { name: 'Coca Cola Lata', price: 6, desc: '350ml' },
    { name: 'Guaraná Antárctica Lata', price: 6, desc: '350ml' },
    { name: 'Fanta Lata', price: 6, desc: '350ml' },
    { name: 'Sprite Lata', price: 6, desc: '350ml' },
    { name: 'Coca Cola 1 Litro', price: 10, desc: '1 litro' },
    { name: 'Coca Cola 2 Litros', price: 15, desc: '2 litros' },
    { name: 'Fanta 2 Litros', price: 14, desc: '2 litros' },
    { name: 'Sprite 2 Litros', price: 14, desc: '2 litros' },
    { name: 'Conquista/Cristalina 2 Litros', price: 10, desc: '2 litros' },
    { name: 'Água', price: 3, desc: '500ml' }
  ],
  sucos: [
    { name: 'Laranja', price: 10, desc: '500ml' },
    { name: 'Laranja c/ Acerola', price: 15, desc: '500ml' },
    { name: 'Laranja c/ Acerola e Morango', price: 19, desc: '500ml' },
    { name: 'Laranja c/ Morango', price: 16, desc: '500ml' },
    { name: 'Maracujá c/ Água', price: 15, desc: '500ml' },
    { name: 'Maracujá c/ Leite Ninho', price: 18, desc: '500ml' },
    { name: 'Morango c/ Leite', price: 16, desc: '500ml' },
    { name: 'Morango c/ Leite Ninho', price: 18, desc: '500ml' },
    { name: 'Acerola', price: 14, desc: '500ml' },
    { name: 'Abacaxi c/ Água', price: 15, desc: '500ml' },
    { name: 'Abacaxi c/ Laranja', price: 16, desc: '500ml' },
    { name: 'Açaí', price: 20, desc: '500ml' }
  ],
  cervejas: [
    { name: 'Brahma Lata', price: 6, desc: '350ml' },
    { name: 'Boa Antárctica Lata', price: 6, desc: '350ml' }
  ]
};

/* ===== STATE ===== */
let activeCategory = 'lanches';
let cart = [];
let pendingItem = null;
let selectedSize = 'meia';
let selectedAddons = [];

/* ===== HELPERS ===== */
function formatPrice(value) {
  return 'R$ ' + value.toFixed(2).replace('.', ',');
}

function getCategoryEmoji(catId) {
  return CATEGORIES.find(c => c.id === catId)?.emoji || '🍽️';
}

function getCategoryLabel(catId) {
  const labels = {
    lanches: 'Lanche', pasteis: 'Pastel', porcoes: 'Porção',
    refrigerantes: 'Refrigerante', sucos: 'Suco', cervejas: 'Cerveja'
  };
  return labels[catId] || 'Item';
}

function getItemSubtotal(item) {
  const addonsTotal = item.addons.reduce((s, a) => s + a.price, 0);
  return (item.price + addonsTotal) * item.qty;
}

function getCartTotal() {
  return cart.reduce((s, item) => s + getItemSubtotal(item), 0);
}

function getCartCount() {
  return cart.reduce((s, item) => s + item.qty, 0);
}

/* ===== PROMOÇÕES ===== */
function renderPromos() {
  const today = new Date().getDay();
  const grid = document.getElementById('promocoesGrid');
  grid.innerHTML = PROMOS.map(p => {
    const isToday = p.day === today;
    return `
      <article class="promo-card ${isToday ? 'promo-card--today' : ''} animate-on-scroll">
        ${isToday ? '<span class="promo-card__badge">HOJE</span>' : ''}
        <img src="assets/logo.png" alt="" class="promo-card__logo" aria-hidden="true">
        <p class="promo-card__day">${p.dayName}-feira</p>
        <h3 class="promo-card__name">${p.name}</h3>
        <p class="promo-card__price"><small>por</small> ${formatPrice(p.price)}</p>
      </article>
    `;
  }).join('');
  observeElements(grid.querySelectorAll('.animate-on-scroll'));
}

/* ===== TABS & PRODUCTS ===== */
function renderTabs() {
  const tabs = document.getElementById('categoryTabs');
  tabs.innerHTML = CATEGORIES.map(c => `
    <button class="tab ${c.id === activeCategory ? 'active' : ''}" data-category="${c.id}" role="tab">${c.label}</button>
  `).join('');

  tabs.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.category;
      renderTabs();
      renderProducts();
    });
  });
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const items = MENU[activeCategory] || [];

  grid.innerHTML = items.map((item, idx) => {
    const isPopular = POPULAR.includes(item.name);
    const priceDisplay = item.sizes
      ? `Meia ${formatPrice(item.sizes.meia)} / Inteira ${formatPrice(item.sizes.inteira)}`
      : formatPrice(item.price);

    return `
      <article class="product-card animate-on-scroll" data-index="${idx}">
        ${isPopular ? '<span class="product-card__badge">🔥 Mais Pedido</span>' : ''}
        <h3 class="product-card__name">${item.name}</h3>
        <p class="product-card__desc">${item.desc}</p>
        <div class="product-card__footer">
          <div class="product-card__price">
            ${item.sizes ? `<small>Meia / Inteira</small>` : ''}
            ${priceDisplay}
          </div>
          <button class="btn btn--outline add-btn" data-index="${idx}">Adicionar</button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => openAddonModal(parseInt(btn.dataset.index)));
  });

  observeElements(grid.querySelectorAll('.animate-on-scroll'));
}

/* ===== ADDON MODAL ===== */
function openAddonModal(index) {
  const item = { ...MENU[activeCategory][index], category: activeCategory };
  pendingItem = item;
  selectedAddons = [];
  selectedSize = 'meia';

  document.getElementById('addonModalTitle').textContent = item.name;
  document.getElementById('addonModalDesc').textContent = item.desc;
  document.getElementById('itemNotes').value = '';

  const sizeSection = document.getElementById('sizeSelector');
  const sizeOptions = document.getElementById('sizeOptions');
  if (item.sizes) {
    sizeSection.hidden = false;
    sizeOptions.innerHTML = `
      <button class="size-option active" data-size="meia">Meia — ${formatPrice(item.sizes.meia)}</button>
      <button class="size-option" data-size="inteira">Inteira — ${formatPrice(item.sizes.inteira)}</button>
    `;
    sizeOptions.querySelectorAll('.size-option').forEach(opt => {
      opt.addEventListener('click', () => {
        sizeOptions.querySelectorAll('.size-option').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        selectedSize = opt.dataset.size;
        updateAddonSubtotal();
      });
    });
  } else {
    sizeSection.hidden = true;
  }

  const addonsSection = document.getElementById('addonsSection');
  const addonsList = document.getElementById('addonsList');
  const catAddons = ADDONS[activeCategory];

  if (catAddons) {
    addonsSection.hidden = false;
    addonsList.innerHTML = catAddons.map((a, i) => `
      <label class="addon-item">
        <input type="checkbox" data-index="${i}">
        <div class="addon-item__info">
          <div class="addon-item__name">${a.name}</div>
          <div class="addon-item__price">+ ${formatPrice(a.price)}</div>
        </div>
      </label>
    `).join('');

    addonsList.querySelectorAll('input').forEach(input => {
      input.addEventListener('change', () => {
        const addon = catAddons[parseInt(input.dataset.index)];
        if (input.checked) {
          selectedAddons.push(addon);
        } else {
          selectedAddons = selectedAddons.filter(a => a.name !== addon.name);
        }
        updateAddonSubtotal();
      });
    });
  } else {
    addonsSection.hidden = true;
    addonsList.innerHTML = '';
  }

  updateAddonSubtotal();
  document.getElementById('addonModal').classList.add('open');
  document.getElementById('addonModal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function getPendingPrice() {
  if (!pendingItem) return 0;
  if (pendingItem.sizes) return pendingItem.sizes[selectedSize];
  return pendingItem.price;
}

function updateAddonSubtotal() {
  const base = getPendingPrice();
  const addonsTotal = selectedAddons.reduce((s, a) => s + a.price, 0);
  document.getElementById('addonModalPrice').textContent = formatPrice(base);
  document.getElementById('addonSubtotal').textContent = formatPrice(base + addonsTotal);
}

function closeAddonModal() {
  document.getElementById('addonModal').classList.remove('open');
  document.getElementById('addonModal').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  pendingItem = null;
}

function confirmAddItem() {
  if (!pendingItem) return;

  const price = getPendingPrice();
  let displayName = pendingItem.name;
  if (pendingItem.sizes) {
    displayName += ` (${selectedSize === 'meia' ? 'Meia' : 'Inteira'})`;
  }

  const cartItem = {
    id: Date.now() + Math.random(),
    name: displayName,
    price,
    category: pendingItem.category,
    addons: [...selectedAddons],
    notes: document.getElementById('itemNotes').value.trim(),
    qty: 1
  };

  cart.push(cartItem);
  closeAddonModal();
  renderCart();
}

/* ===== CART ===== */
function renderCartItemHTML(item) {
  const addonsTotal = item.addons.reduce((s, a) => s + a.price, 0);
  const subtotal = getItemSubtotal(item);
  const addonsText = item.addons.length
    ? 'Adicional: ' + item.addons.map(a => a.name).join(', ') + (addonsTotal > 0 ? ` (${formatPrice(addonsTotal)})` : '')
    : '';

  const qtyBadge = item.qty > 1 ? `<span class="cart-item__qty-badge">${item.qty}x</span>` : '';

  return `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item__header">
        <span class="cart-item__name">${qtyBadge}<span class="cart-item__cat">${getCategoryLabel(item.category)}</span> ${item.name} <em>${formatPrice(item.price)}/un.</em></span>
        <button class="cart-item__remove" data-id="${item.id}" aria-label="Remover">&times;</button>
      </div>
      ${addonsText ? `<p class="cart-item__addons">${addonsText}</p>` : ''}
      ${item.notes ? `<p class="cart-item__notes">Obs: ${item.notes}</p>` : ''}
      <div class="cart-item__footer">
        <div class="cart-item__qty">
          <button class="qty-minus" data-id="${item.id}">−</button>
          <span>${item.qty}</span>
          <button class="qty-plus" data-id="${item.id}">+</button>
        </div>
        <span class="cart-item__subtotal">${formatPrice(subtotal)}</span>
      </div>
    </div>
  `;
}

function bindCartEvents(container) {
  container.querySelectorAll('.cart-item__remove').forEach(btn => {
    btn.addEventListener('click', () => {
      cart = cart.filter(i => i.id !== parseFloat(btn.dataset.id));
      renderCart();
    });
  });
  container.querySelectorAll('.qty-minus').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = cart.find(i => i.id === parseFloat(btn.dataset.id));
      if (item) {
        item.qty--;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== item.id);
        renderCart();
      }
    });
  });
  container.querySelectorAll('.qty-plus').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = cart.find(i => i.id === parseFloat(btn.dataset.id));
      if (item) { item.qty++; renderCart(); }
    });
  });
}

function renderCart() {
  const count = getCartCount();
  const total = getCartTotal();
  const hasItems = cart.length > 0;

  ['cartBadge', 'cartBadgeMobile'].forEach(id => {
    document.getElementById(id).textContent = count;
  });

  document.getElementById('cartBarTotal').textContent = formatPrice(total);
  document.getElementById('cartCountDesktop').textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;
  const countMobile = document.getElementById('cartCountMobile');
  if (countMobile) countMobile.textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;
  document.getElementById('cartTotalDesktop').textContent = formatPrice(total);
  document.getElementById('cartTotalMobile').textContent = formatPrice(total);

  const desktopItems = document.getElementById('cartItemsDesktop');
  const mobileItems = document.getElementById('cartItemsMobile');

  if (hasItems) {
    const html = cart.map(renderCartItemHTML).join('');
    desktopItems.innerHTML = html;
    mobileItems.innerHTML = html;
    bindCartEvents(desktopItems);
    bindCartEvents(mobileItems);
  } else {
    desktopItems.innerHTML = '';
    mobileItems.innerHTML = '';
  }

  ['cartEmptyDesktop', 'cartEmptyMobile'].forEach(id => {
    document.getElementById(id).style.display = hasItems ? 'none' : 'block';
  });

  ['cartFooterDesktop', 'cartFooterMobile'].forEach(id => {
    document.getElementById(id).classList.toggle('visible', hasItems);
  });

  document.getElementById('cartBar').classList.toggle('visible', hasItems);
}

/* ===== WHATSAPP ORDER ===== */
function buildWhatsAppMessage() {
  const address = document.getElementById('addressDesktop').value.trim()
    || document.getElementById('addressMobile').value.trim();
  const notes = document.getElementById('notesDesktop').value.trim()
    || document.getElementById('notesMobile').value.trim();

  let msg = '*Olá! Gostaria de fazer o seguinte pedido:*\n';

  cart.forEach(item => {
    const label = getCategoryLabel(item.category);
    const addonsTotal = item.addons.reduce((s, a) => s + a.price, 0);
    const subtotal = getItemSubtotal(item);
    const qtyPrefix = item.qty > 1 ? `${item.qty}x ` : '';

    msg += `\n*${label}:* ${qtyPrefix}${item.name} - ${formatPrice(item.price)}`;
    msg += item.qty > 1 ? ' (un.)\n' : '\n';

    if (item.addons.length) {
      const addonsNames = item.addons.map(a => a.name).join(', ');
      if (item.qty > 1) {
        msg += `${addonsNames} (${formatPrice(addonsTotal)}/un. = ${formatPrice(addonsTotal * item.qty)})\n`;
      } else {
        msg += `${addonsNames} (${formatPrice(addonsTotal)})\n`;
      }
    }
    if (item.notes) msg += `Obs: ${item.notes}\n`;
    msg += `Subtotal: ${formatPrice(subtotal)}\n`;
  });

  msg += `\n*TOTAL: ${formatPrice(getCartTotal())}*\n`;
  msg += `*Endereço:* ${address || 'Não informado'}\n`;
  if (notes) msg += `*Observações:* ${notes}`;

  return encodeURIComponent(msg);
}

function sendOrder() {
  if (!cart.length) return;

  const address = document.getElementById('addressDesktop').value.trim()
    || document.getElementById('addressMobile').value.trim();

  if (!address) {
    alert('Por favor, informe o endereço de entrega antes de enviar o pedido.');
    return;
  }

  const msg = buildWhatsAppMessage();
  window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, '_blank');
}

/* ===== MOBILE MENU ===== */
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  });

  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });
}

/* ===== CART MODAL ===== */
function openCartModal() {
  document.getElementById('cartModal').classList.add('open');
  document.getElementById('cartModal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCartModal() {
  document.getElementById('cartModal').classList.remove('open');
  document.getElementById('cartModal').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ===== SCROLL OBSERVER ===== */
function observeElements(elements) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

function initScrollAnimations() {
  observeElements(document.querySelectorAll('.animate-on-scroll'));
}

function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* ===== SYNC ADDRESS/NOTES ===== */
function syncFields(sourceId, targetId) {
  document.getElementById(sourceId).addEventListener('input', (e) => {
    document.getElementById(targetId).value = e.target.value;
  });
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  renderPromos();
  renderTabs();
  renderProducts();
  renderCart();
  initMobileMenu();
  initScrollAnimations();
  initNavbarScroll();

  syncFields('addressDesktop', 'addressMobile');
  syncFields('addressMobile', 'addressDesktop');
  syncFields('notesDesktop', 'notesMobile');
  syncFields('notesMobile', 'notesDesktop');

  document.getElementById('closeAddonModal').addEventListener('click', closeAddonModal);
  document.getElementById('addonModalOverlay').addEventListener('click', closeAddonModal);
  document.getElementById('confirmAddItem').addEventListener('click', confirmAddItem);

  document.getElementById('openCartMobile').addEventListener('click', openCartModal);
  document.getElementById('openCartNav').addEventListener('click', () => {
    if (window.innerWidth < 1024) {
      openCartModal();
    } else {
      // On desktop, scroll to the cart sidebar
      const cartSidebar = document.getElementById('cartDesktop');
      if (cartSidebar) {
        cartSidebar.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Optional: add a temporary highlight effect
        cartSidebar.style.transition = 'box-shadow 0.3s';
        cartSidebar.style.boxShadow = '0 0 0 3px rgba(255, 215, 0, 0.5)';
        setTimeout(() => {
          cartSidebar.style.boxShadow = '';
        }, 1500);
      }
    }
  });
  document.getElementById('closeCartModal').addEventListener('click', closeCartModal);
  document.getElementById('cartModalOverlay').addEventListener('click', closeCartModal);

  document.getElementById('sendOrderDesktop').addEventListener('click', sendOrder);
  document.getElementById('sendOrderMobile').addEventListener('click', sendOrder);
});
