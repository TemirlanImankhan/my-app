// script.js

// --- CART CLASS ---
class Cart {
    constructor() {
        this.items = this.loadCart();
        this.updateCartCount();
    }

    loadCart() {
        const savedCart = localStorage.getItem('cart') || localStorage.getItem('lenscraft_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
        localStorage.setItem('lenscraft_cart', JSON.stringify(this.items));
        this.updateCartCount();
        this.updateCartUI();
    }

    addItem(item) {
        const existingItem = this.items.find(i => i.id === item.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({ ...item, quantity: 1 });
        }
        this.saveCart();
        this.showToast(`"${item.name}" added to cart`);
    }

    removeItem(itemId) {
        this.items = this.items.filter(i => i.id !== itemId);
        this.saveCart();
        this.showToast('Service removed');
    }

    updateQuantity(itemId, quantity) {
        const item = this.items.find(i => i.id === itemId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(itemId);
            } else {
                item.quantity = quantity;
                this.saveCart();
            }
        }
    }

    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    updateCartCount() {
        const cartCounts = document.querySelectorAll('.cart-count');
        const totalItems = this.getTotalItems();
        cartCounts.forEach(el => {
            el.textContent = totalItems;
            el.style.display = totalItems > 0 ? 'flex' : 'none';
        });
    }

    updateCartUI() {
        const cartContainer = document.querySelector('.cart-items');
        const summaryContainer = document.querySelector('.cart-summary');
        
        if (!cartContainer) return;

        if (this.items.length === 0) {
            cartContainer.innerHTML = `
                <div class="empty-cart" style="text-align:center; padding: 50px;">
                    <i class="fas fa-shopping-basket" style="font-size: 3rem; color: #ccc;"></i>
                    <p style="margin-top: 20px;">Your cart is empty</p>
                    <button onclick="window.location.href='index.html#services'" class="btn-primary" style="margin-top:20px;">View Services</button>
                </div>`;
            if (summaryContainer) summaryContainer.innerHTML = '';
            return;
        }

        cartContainer.innerHTML = this.items.map(item => `
            <div class="cart-item" style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #eee; padding: 15px 0;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
                    <div>
                        <h4 style="margin: 0;">${item.name}</h4>
                        <p style="color: #ff4d4d; font-weight: bold; margin: 5px 0;">${item.price.toLocaleString()} ₸</p>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div style="display: flex; align-items: center; gap: 10px; background: #f4f4f4; padding: 5px 12px; border-radius: 20px;">
                        <button onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})" style="border:none; background:none; cursor:pointer;">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})" style="border:none; background:none; cursor:pointer;">+</button>
                    </div>
                    <button onclick="cart.removeItem('${item.id}')" style="background: none; border: none; color: #999; cursor: pointer;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');

        if (summaryContainer) {
            const total = this.getTotalPrice();
            summaryContainer.innerHTML = `
                <div style="background: #f9f9f9; padding: 25px; border-radius: 15px; position: sticky; top: 100px;">
                    <h3 style="margin-top:0">Summary</h3>
                    <div style="display: flex; justify-content: space-between; margin: 20px 0; font-size: 1.2rem; font-weight:bold;">
                        <span>Total:</span>
                        <span>${total.toLocaleString()} ₸</span>
                    </div>
                    <button onclick="cart.checkout()" class="btn-primary" style="width: 100%; margin-bottom:10px;">Proceed to Checkout</button>
                    <button onclick="cart.clearCart()" style="width:100%; background:none; border:none; color:#888; cursor:pointer; font-size:0.9rem;">Clear Cart</button>
                </div>
            `;
        }
    }

    clearCart() {
        if (confirm('Are you sure you want to clear your cart?')) {
            this.items = [];
            this.saveCart();
        }
    }

    checkout() {
        if (this.items.length === 0) return;
        window.location.href = 'booking.html?checkout=true';
    }

    showToast(message) {
        const toast = document.createElement('div');
        toast.style.cssText = "position:fixed; bottom:20px; right:20px; background:#333; color:#fff; padding:12px 24px; border-radius:8px; z-index:10000; box-shadow:0 4px 12px rgba(0,0,0,0.3); font-family: sans-serif;";
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }
}

const cart = new Cart();

// --- AUTHENTICATION SYSTEM ---

function renderAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const authLink = document.getElementById('auth-link');

    if (!authLink) return;

    if (user) {
        // Render user profile block if logged in
        authLink.innerHTML = `
            <div class="user-profile" style="display: flex; align-items: center; gap: 8px; background: rgba(255,77,77,0.1); padding: 5px 12px; border-radius: 20px;">
                <span style="color: #ff4d4d; font-weight: bold; font-size: 0.9rem;">
                    <i class="fas fa-user-circle"></i> ${user.username}
                </span>
                <a href="#" id="logoutBtn" style="color: #888; text-decoration: none; font-size: 0.75rem; border-left: 1px solid #ddd; padding-left: 8px;">Logout</a>
            </div>
        `;

        document.getElementById('logoutBtn').onclick = (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.reload();
        };
    } else {
        // Default login link
        authLink.innerHTML = `<a href="login.html"><i class="fas fa-user-circle"></i> Login</a>`;
    }
}

// --- UTILITY FUNCTIONS ---

function prefillBookingForm() {
    const serviceParam = new URLSearchParams(window.location.search).get('service');
    const checkoutParam = new URLSearchParams(window.location.search).get('checkout');
    const serviceSelect = document.getElementById('service');
    
    if (serviceSelect && serviceParam) serviceSelect.value = serviceParam;
    
    if (checkoutParam === 'true') {
        const orderSummary = document.querySelector('.booking-info');
        if (orderSummary && cart.items.length > 0) {
            let html = '<h3>Your Order</h3><ul style="list-style:none; padding:0;">';
            cart.items.forEach(item => {
                html += `<li style="margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:5px;">
                    ${item.name} x${item.quantity} — <b>${(item.price * item.quantity).toLocaleString()} ₸</b>
                </li>`;
            });
            html += `<li style="font-size:1.2rem; margin-top:15px;"><b>Total: ${cart.getTotalPrice().toLocaleString()} ₸</b></li></ul>`;
            orderSummary.innerHTML = html;
        }
    }
}

function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const modal = document.getElementById('successModal');
            if (modal) modal.classList.add('active');
            
            setTimeout(() => {
                cart.items = [];
                cart.saveCart();
            }, 1000);
            bookingForm.reset();
        });
    }
}

function initModals() {
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.onclick = () => btn.closest('.modal').classList.remove('active');
    });
}

function setActiveNavLink() {
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-list a').forEach(link => {
        if (link.getAttribute('href') && link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    renderAuth(); 
    prefillBookingForm();
    initBookingForm();
    initModals();
    setActiveNavLink();
    
    if (window.location.pathname.includes('cart.html')) {
        cart.updateCartUI();
    }
});