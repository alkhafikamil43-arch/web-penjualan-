// Data produk Kue Cubit Es Krim dengan gambar real
const products = [
    {
        id: 1,
        name: "Kue Cubit Original Es Krim Vanilla",
        price: 15000,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        description: "Kue cubit lembut dengan es krim vanilla premium",
        category: "Original"
    },
    {
        id: 2,
        name: "Kue Cubit Coklat + Oreo",
        price: 18000,
        image: "https://images.unsplash.com/photo-1579373593861-05a5e6f35311?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Kue cubit coklat topping oreo renyah",
        category: "Coklat"
    },
    {
        id: 3,
        name: "Kue Cubit Strawberry Cheese",
        price: 20000,
        image: "https://images.unsplash.com/photo-1603535766080-518e6a9f18f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Kombinasi sempurna strawberry + keju lezat",
        category: "Fruit"
    },
    {
        id: 4,
        name: "Kue Cubit Matcha Green Tea",
        price: 22000,
        image: "https://images.unsplash.com/photo-1542994983-9de2e92e4d2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Matcha premium Jepang dengan es krim susu",
        category: "Premium"
    },
    {
        id: 5,
        name: "Kue Cubit Durian King",
        price: 25000,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Durian segar asli Medan, wangi menggoda",
        category: "Durian"
    },
    {
        id: 6,
        name: "Kue Cubit Nutella + Pisang",
        price: 19000,
        image: "https://images.unsplash.com/photo-1562440499-64b4a9a2c398?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Nutella premium + pisang madu segar",
        category: "Nutella"
    }
];

let cart = [];

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartUI();
    
    // Smooth scrolling untuk nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Render products
function renderProducts() {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-badge">${product.category}</div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">Rp ${formatRupiah(product.price)}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

// Format Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(angka).replace('Rp', 'Rp ');
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    showNotification(`${product.name} ditambahkan ke keranjang!`, 'success');
    
    // Vibrate untuk mobile
    if (navigator.vibrate) {
        navigator.vibrate(100);
    }
}

// Update cart UI
function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = cartCount || 0;
    renderCartItems();
}

// Render cart items
function renderCartItems() {
    const cartItemsEl = document.getElementById('cartItems');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cart.length === 0) {
        cartItemsEl.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #666;">
                <i class="fas fa-shopping-cart" style="font-size: 4rem; margin-bottom: 20px; opacity: 0.5;"></i>
                <p>Keranjang pesanan kosong</p>
                <a href="#products" class="btn-secondary" style="margin-top: 20px; display: inline-block;">
                    Lihat Menu
                </a>
            </div>
        `;
        document.getElementById('cartTotal').textContent = formatRupiah(0);
        document.getElementById('whatsappOrderBtn').style.display = 'none';
        return;
    }
    
    document.getElementById('whatsappOrderBtn').style.display = 'block';
    
    cartItemsEl.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Rp ${formatRupiah(item.price)}</p>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="quantity-btn remove-btn" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <div class="item-total">
                    Total: Rp ${formatRupiah(item.price * item.quantity)}
                </div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('cartTotal').textContent = formatRupiah(total);
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            showNotification(`Quantity diupdate: ${item.name}`, 'info');
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    const itemName = cart.find(item => item.id === productId)?.name;
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    showNotification(`${itemName} dihapus dari keranjang`, 'warning');
}

// Toggle cart modal
function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.toggle('active');
    
    if (modal.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Send order to WhatsApp
function sendOrderToWhatsApp() {
    if (cart.length === 0) {
        showNotification('Keranjang kosong!', 'error');
        return;
    }
    
    const waNumber = '62881025597435'; // 0881025597435 tanpa 0 awal
    const customerName = prompt('Masukkan nama Anda:') || 'Pelanggan';
    const customerPhone = prompt('Nomor HP untuk konfirmasi (opsional):') || '';
    const customerAddress = prompt('Alamat pengiriman:') || '';
    
    const orderDetails = cart.map(item => 
        `🍪 ${item.name}\n   Jumlah: ${item.quantity}x\n   Harga: Rp ${formatRupiah(item.price)}\n   Subtotal: Rp ${formatRupiah(item.price * item.quantity)}`
    ).join('\n\n');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const message = `Halo admin Kue Cubit Es Krim! 🍨🍪

📝 *PESANAN BARU*
Nama: ${customerName}
${customerPhone ? `HP: ${customerPhone}` : ''}
Alamat: ${customerAddress}

📋 *Detail Pesanan:*
${orderDetails}

💰 *TOTAL: ${formatRupiah(total)}*

⏰ Siap diantar kapan ya?`;

    const whatsappURL = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
    
    showNotification('Pesanan berhasil dikirim ke WhatsApp!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    // Hapus notifikasi sebelumnya
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${getIcon(type)}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove
    setTimeout(() => {
        notification.remove();
    }, 4000);
}

function getIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || 'fa-info-circle';
}

// Mobile menu toggle
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
        navMenu.classList.remove('active');
    }
});

// Close cart modal when clicking outside
document.getElementById('cartModal').addEventListener('click', function(e) {
    if (e.target === this) {
        toggleCart();
    }
});

// Keyboard support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('cartModal');
        if (modal.classList.contains('active')) {
            toggleCart();
        }
    }
});

// Intersection Observer untuk animasi scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Preload images untuk performa
function preloadImages() {
    products.forEach(product => {
        const img = new Image();
        img.src = product.image;
    });
}

preloadImages();