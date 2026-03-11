document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();
    
    // --- NAVIGATION (SPA LOGIC) ---
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.page-section');
    
    function navigateTo(targetId) {
        // Hide all sections
        sections.forEach(sec => sec.classList.remove('active'));
        // Show target section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
        
        // Update nav styling
        navLinks.forEach(link => {
            if (link.dataset.target === targetId) {
                link.classList.add('text-sky-400');
                link.classList.remove('text-slate-300', 'hover:text-white');
            } else {
                link.classList.remove('text-sky-400');
                link.classList.add('text-slate-300', 'hover:text-white');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.dataset.target;
            navigateTo(targetId);
        });
    });

    // --- TIMERS ---
    // Destello Venta Timer
    const countdownEl = document.getElementById('flash-timer');
    if (countdownEl) {
        let time = 3600 * 5; // 5 hours in seconds
        setInterval(() => {
            time--;
            const h = Math.floor(time / 3600).toString().padStart(2, '0');
            const m = Math.floor((time % 3600) / 60).toString().padStart(2, '0');
            const s = (time % 60).toString().padStart(2, '0');
            countdownEl.textContent = `${h}:${m}:${s}`;
        }, 1000);
    }

    // --- CART LOGIC ---
    let cart = [];
    const cartOverlay = document.getElementById('cart-overlay');
    const cartModal = document.getElementById('cart-modal');
    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart');
    const cartCountEl = document.getElementById('cart-count');
    const cartItemsEl = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');

    function toggleCart() {
        const isOpen = cartModal.classList.contains('open');
        if (isOpen) {
            cartModal.classList.remove('open');
            cartOverlay.classList.remove('open');
        } else {
            cartModal.classList.add('open');
            cartOverlay.classList.add('open');
            renderCart();
        }
    }

    cartBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);

    // Global Add to Cart function
    window.addToCart = function(id, name, price, img) {
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({ id, name, price, img, qty: 1 });
        }
        updateCartCount();
        showNotification(`Añadido: ${name}`);
    };

    window.removeFromCart = function(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartCount();
        renderCart();
    };

    function updateCartCount() {
        const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
        cartCountEl.textContent = totalItems;
        if(totalItems > 0) {
            cartCountEl.classList.remove('hidden');
        } else {
            cartCountEl.classList.add('hidden');
        }
    }

    function renderCart() {
        cartItemsEl.innerHTML = '';
        let total = 0;
        
        if (cart.length === 0) {
            cartItemsEl.innerHTML = '<div class="text-slate-400 text-center mt-10">Tu cesta está vacía.</div>';
        } else {
            cart.forEach(item => {
                total += item.price * item.qty;
                const div = document.createElement('div');
                div.className = 'flex items-center gap-4 bg-slate-800/50 p-3 rounded-2xl mb-3';
                div.innerHTML = `
                    <div class="w-16 h-16 bg-slate-700 rounded-xl flex-shrink-0"></div>
                    <div class="flex-grow">
                        <h4 class="text-sm font-medium">${item.name}</h4>
                        <div class="text-rose-500 font-bold mt-1">$${item.price.toLocaleString()}</div>
                    </div>
                    <div class="flex flex-col items-center gap-1">
                        <span class="text-xs bg-slate-700 px-2 py-1 rounded-md">x${item.qty}</span>
                        <button onclick="removeFromCart('${item.id}')" class="text-slate-400 hover:text-rose-500">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    </div>
                `;
                cartItemsEl.appendChild(div);
            });
            lucide.createIcons(); // Re-init icons for new DOM
        }
        
        cartTotalEl.textContent = `$${total.toLocaleString()}`;
    }

    function showNotification(msg) {
        // Simple toast implementation
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 bg-sky-500 text-white px-6 py-3 rounded-full shadow-lg z-50 transform transition-all duration-300 translate-y-10 opacity-0';
        toast.textContent = msg;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.remove('translate-y-10', 'opacity-0');
        }, 10);
        
        setTimeout(() => {
            toast.classList.add('translate-y-10', 'opacity-0');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // --- BUBBLES LOGIC ---
    
    // WhatsApp
    const waBtn = document.getElementById('bubble-ws-btn');
    const waPanel = document.getElementById('bubble-ws-panel');
    const waClose = document.getElementById('ws-close');

    waBtn.addEventListener('click', () => {
        waPanel.classList.toggle('open-right');
        // Close Leda if open
        lemaPanel.classList.remove('open-left');
    });
    waClose.addEventListener('click', () => waPanel.classList.remove('open-right'));

    // Leda AI
    const ledaBtn = document.getElementById('bubble-leda-btn');
    const lemaPanel = document.getElementById('bubble-leda-panel');
    const ledaClose = document.getElementById('leda-close');
    const ledaOptions = document.getElementById('leda-options');
    const ledaCitaForm = document.getElementById('leda-cita-form');
    const btnAgendar = document.getElementById('btn-agendar-cita');
    const formCita = document.getElementById('form-cita-interna');
    const ledaWelcome = document.getElementById('leda-welcome-text');

    ledaBtn.addEventListener('click', () => {
        lemaPanel.classList.toggle('open-left');
        // Reset state
        ledaOptions.classList.remove('hidden');
        ledaCitaForm.classList.add('hidden');
        ledaWelcome.textContent = "Hola, soy Leda. Atiendo tus dudas 24/7. ¿Buscas un accesorio o quieres agendar una cita técnica?";
        // Close WS if open
        waPanel.classList.remove('open-right');
    });

    ledaClose.addEventListener('click', () => lemaPanel.classList.remove('open-left'));

    btnAgendar.addEventListener('click', () => {
        ledaOptions.classList.add('hidden');
        ledaCitaForm.classList.remove('hidden');
        ledaWelcome.textContent = "Perfecto, por favor completa estos datos para agendar tu cita:";
    });

    formCita.addEventListener('submit', (e) => {
        e.preventDefault();
        ledaCitaForm.innerHTML = `
            <div class="text-center py-4">
                <div class="mx-auto w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mb-3">
                    <i data-lucide="check" class="text-green-500 w-6 h-6"></i>
                </div>
                <p class="text-sm text-slate-200">Cita registrada.<br>Te contactaremos al abrir el local.</p>
            </div>
        `;
        lucide.createIcons();
    });

    // Dummy populate store content
    populateStore();
});

function populateStore() {
    const grid = document.getElementById('store-grid');
    if (!grid) return;
    
    const products = [
        { id: 'p1', name: 'Pantalla iPhone 13 Pro', price: 850000, cat: 'Pantallas' },
        { id: 'p2', name: 'Batería Samsung S22', price: 120000, cat: 'Baterías' },
        { id: 'p3', name: 'Cargador Carga Rápida 20W', price: 45000, cat: 'Cargadores' },
        { id: 'p4', name: 'Case Spigen Tough Armor', price: 85000, cat: 'Cases' },
        { id: 'p5', name: 'Pantalla Xiaomi Redmi Note 11', price: 180000, cat: 'Pantallas' },
        { id: 'p6', name: 'Batería iPhone 11', price: 150000, cat: 'Baterías' },
    ];

    grid.innerHTML = products.map(p => `
        <div class="glass-card rounded-3xl p-4 flex flex-col">
            <div class="w-full h-48 bg-slate-800 rounded-2xl mb-4 flex items-center justify-center">
                <i data-lucide="smartphone" class="w-12 h-12 text-slate-600"></i>
            </div>
            <div class="text-xs text-sky-400 font-semibold mb-1">${p.cat}</div>
            <h3 class="text-lg font-medium text-white mb-2 leading-tight">${p.name}</h3>
            <div class="mt-auto flex items-end justify-between">
                <div class="text-rose-500 font-bold text-xl">$${p.price.toLocaleString()}</div>
                <button onclick="addToCart('${p.id}', '${p.name}', ${p.price}, '')" class="bg-sky-500 hover:bg-sky-400 text-white p-2 rounded-xl transition-colors">
                    <i data-lucide="shopping-cart" class="w-5 h-5"></i>
                </button>
            </div>
        </div>
    `).join('');
    // Init icons in the new HTML
    if (window.lucide) lucide.createIcons();
}
