

const PRODUCTS = [
    { id: 'p1', name: 'Electric Drill', price: 2499, category: 'tools', desc: 'Cordless drill ideal for home repairs.', img: 'images/download.jpeg' },
    { id: 'p2', name: 'Canvas Tool Bag', price: 799, category: 'tools', desc: 'Rugged bag to carry your tools.', img: 'images/canvas-tool-bag.jpeg' },
    { id: 'p3', name: 'Flooring Adhesive (5kg)', price: 599, category: 'materials', desc: 'Strong adhesive for tiles & flooring.', img: 'images/Flooring-adhesive.jpeg' },
    { id: 'p4', name: 'Paint (1L) - White', price: 349, category: 'materials', desc: 'High coverage emulsion paint.', img: 'images/Paint.jpeg' },
    { id: 'p5', name: 'Electric Kettle', price: 1299, category: 'appliances', desc: '1.5L fast-boil kettle.', img: 'images/elctric-kettle.jpeg' },
    { id: 'p6', name: 'Work Gloves (Pack of 2)', price: 199, category: 'tools', desc: 'Comfortable protective gloves.', img: 'images/gloves.jpeg' },
    { id: 'p7', name: 'Hammer', price: 299, category: 'tools', desc: 'Durable hammer for construction.', img: 'images/hammer.jpeg' },
    { id: 'p8', name: 'Safety Helmet', price: 499, category: 'safety', desc: 'Protective helmet for worker safety.', img: 'images/Safety Helmet.jpeg' },
    { id: 'p9', name: 'Measuring Tape (5m)', price: 149, category: 'tools', desc: 'Compact and accurate measuring tape.', img: 'images/Measuring Tape (5m).jpeg' },
    { id: 'p10', name: 'Tile Cutter', price: 899, category: 'tools', desc: 'Heavy duty manual tile cutter.', img: 'images/Tile Cutter.jpeg' },
    { id: 'p11', name: 'Ceiling Fan', price: 1699, category: 'appliances', desc: 'Energy efficient ceiling fan.', img: 'images/Ceiling Fan.jpeg' },
    { id: 'p12', name: 'LED Bulb (9W)', price: 99, category: 'appliances', desc: 'Energy-saving LED bulb.', img: 'images/LED Bulb (9W).jpeg' },
    { id: 'p13', name: 'Cement Bag (50kg)', price: 399, category: 'materials', desc: 'High quality Portland cement.', img: 'images/Cement Bag (50kg).jpeg' },
    { id: 'p14', name: 'Plumbing Wrench', price: 249, category: 'tools', desc: 'Durable wrench for pipes.', img: 'images/Plumbing Wrench.jpeg' },
    { id: 'p15', name: 'Wooden Ladder', price: 1599, category: 'tools', desc: 'Sturdy ladder for household use.', img: 'images/Wooden Ladder.jpeg' },
    { id: 'p16', name: 'Safety Shoes', price: 899, category: 'safety', desc: 'Slip-resistant steel toe safety shoes.', img: 'images/Safety Shoes.jpeg' }
];


        // DOM refs
        const productsEl = document.getElementById('products');
        const cartListEl = document.getElementById('cartList');
        const totalPriceEl = document.getElementById('totalPrice');
        const countEl = document.getElementById('count');
        const categoryEl = document.getElementById('category');
        const searchEl = document.getElementById('search');

        // Cart state
        let cart = {}; // { productId: {product, qty} }

        // Helpers
        function money(n) { return '₹' + n.toLocaleString('en-IN'); }

        function saveCart() { localStorage.setItem('mini_store_cart', JSON.stringify(cart)); }
        function loadCart() { try { const raw = localStorage.getItem('mini_store_cart'); cart = raw ? JSON.parse(raw) : {}; } catch (e) { cart = {}; } }

        // Render products
        function renderProducts(list) {
            productsEl.innerHTML = '';
            countEl.textContent = list.length;
            list.forEach(p => {
                const card = document.createElement('div'); card.className = 'card';
                card.innerHTML = `
          <div class="img"><img src="${p.img}" alt="${p.name}" style="width:100%;height:120px;object-fit:cover;border-radius:8px"></div>

          <div class="meta"><div class="name">${p.name}</div><div class="price">${money(p.price)}</div></div>
          <div class="desc">${p.desc}</div>
          <div style="display:flex;gap:8px;justify-content:space-between;align-items:center;margin-top:8px">
            <div class="small">Category: ${p.category}</div>
            <div>
              <button class="btn ghost" onclick="viewDetails('${p.id}')">View</button>
              <button class="btn" onclick="addToCart('${p.id}')">Add</button>
            </div>
          </div>
        `;
                productsEl.appendChild(card);
            });
        }

        // Cart functions
        function addToCart(id) {
            const product = PRODUCTS.find(x => x.id === id);
            if (!product) return;
            if (cart[id]) cart[id].qty += 1; else cart[id] = { product, qty: 1 };
            saveCart(); renderCart();
        }

        function updateQty(id, delta) {
            if (!cart[id]) return;
            cart[id].qty += delta;
            if (cart[id].qty <= 0) delete cart[id];
            saveCart(); renderCart();
        }

        function removeItem(id) { delete cart[id]; saveCart(); renderCart(); }

        function clearCart() { cart = {}; saveCart(); renderCart(); }

        function renderCart() {
            cartListEl.innerHTML = '';
            const items = Object.values(cart);
            if (items.length === 0) { cartListEl.innerHTML = '<div class="empty">Your cart is empty — add items to continue.</div>'; totalPriceEl.textContent = '₹0'; return; }

            let total = 0;
            items.forEach(entry => {
                const { product, qty } = entry; const line = product.price * qty; total += line;
                const el = document.createElement('div'); el.className = 'cart-item';
                el.innerHTML = `
          <div class="cart-thumb">${product.name.split(' ').slice(0, 1).map(s => s[0]).join('').toUpperCase()}</div>
          <div class="cart-info">
            <div style="display:flex;justify-content:space-between;align-items:center"><div><strong>${product.name}</strong><div class="small">${money(product.price)} each</div></div><div style="text-align:right">${money(line)}</div></div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
              <div class="qty">
                <button class="btn ghost" onclick="updateQty('${product.id}',-1)">-</button>
                <div class="small">Qty: <strong>${qty}</strong></div>
                <button class="btn ghost" onclick="updateQty('${product.id}',1)">+</button>
              </div>
              <button class="btn ghost" onclick="removeItem('${product.id}')">Remove</button>
            </div>
          </div>
        `;
                cartListEl.appendChild(el);
            });
            totalPriceEl.textContent = money(total);
        }

        // Utility features: view details, search, filter
        function viewDetails(id) { const p = PRODUCTS.find(x => x.id === id); if (!p) return; alert(p.name + "\n\n" + p.desc + "\n\nPrice: " + money(p.price)); }

        function populateCategories() {
            const cats = ['all', ...new Set(PRODUCTS.map(p => p.category))];
            categoryEl.innerHTML = cats.map(c => `<option value="${c}">${c[0].toUpperCase() + c.slice(1)}</option>`).join('');
        }

        function filterAndRender() {
            const q = searchEl.value.trim().toLowerCase(); const cat = categoryEl.value;
            let list = PRODUCTS.filter(p => (p.name + ' ' + p.desc).toLowerCase().includes(q));
            if (cat && cat !== 'all') list = list.filter(p => p.category === cat);
            renderProducts(list);
        }

        // Events
        document.getElementById('clearCart').addEventListener('click', () => { if (confirm('Clear cart?')) clearCart(); });
        document.getElementById('clearStorage').addEventListener('click', () => { if (confirm('Reset everything (including saved cart)?')) { localStorage.removeItem('mini_store_cart'); location.reload(); } });
        document.getElementById('checkout').addEventListener('click', () => {
            const items = Object.values(cart);
            if (items.length === 0) { alert('Your cart is empty'); return; }
            // Checkout placeholder — no payments
            const summary = items.map(e => `${e.product.name} (x${e.qty})`).join('\n');
            alert('Checkout summary:\n\n' + summary + '\n\nTotal: ' + totalPriceEl.textContent + '\n\nThis is a demo — implement payment or order backend to proceed.');
        });

        searchEl.addEventListener('input', () => filterAndRender());
        categoryEl.addEventListener('change', () => filterAndRender());

        // init
        (function init() { populateCategories(); loadCart(); filterAndRender(); renderCart(); })();

        // Expose some functions to buttons inside string templates
        window.addToCart = addToCart; window.updateQty = updateQty; window.removeItem = removeItem; window.viewDetails = viewDetails;