const API = "http://127.0.0.1:5000/menu";
const ORDERS_API = "http://127.0.0.1:5000/orders";

let order = [];
let allMenuItems = [];
let currentFilter = 'all';
let isLoadingMenu = false;

// Initialize page
window.addEventListener('DOMContentLoaded', () => {
    loadMenu();
    setupSlideshow();
    optimizeMobilePerformance();
});

// Mobile performance optimizations
function optimizeMobilePerformance() {
    // Prevent double-tap zoom on buttons
    document.addEventListener('touchstart', function() {}, { passive: true });

    // Passive event listeners for scroll performance
    document.addEventListener('touchmove', function() {}, { passive: true });

    // Optimize input fields for mobile
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            setTimeout(() => this.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
        }, { passive: true });
    });
}

// Load menu from database
function loadMenu() {
    if (isLoadingMenu) return;
    isLoadingMenu = true;

    console.log("Attempting to load menu from:", API);
    
    fetch(API)
        .then(res => {
            console.log("Response status:", res.status);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json();
        })
        .then(data => {
            console.log("Menu data received:", data);
            allMenuItems = data;
            renderMenu(allMenuItems);
            isLoadingMenu = false;
        })
        .catch(err => {
            console.error("Error loading menu:", err);
            // Show error message in menu container
            const container = document.getElementById('menuContainer');
            container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 20px; color: red;">
                ⚠️ Could not load menu. Make sure the backend is running at ${API}
            </p>`;
            isLoadingMenu = false;
        });
}

// Render menu items with performance optimization
function renderMenu(items) {
    const container = document.getElementById('menuContainer');
    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 20px;">No items available</p>';
        return;
    }

    // Use DocumentFragment for better performance
    const fragment = document.createDocumentFragment();

    items.forEach(item => {
        const categoryEmoji = {
            'veg': '🌱',
            'nonveg': '🔴',
            'drinks': '🥤',
            'dessert': '🍰'
        }[item.category] || '🍽️';

        const card = document.createElement('div');
        card.className = `menu-card ${item.category}`;
        card.innerHTML = `
            <div class="menu-info">
                <div class="menu-title">
                    <span>${categoryEmoji} ${item.name}</span>
                    <span class="price">Rs. ${item.price}</span>
                </div>
                <p>${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</p>
            </div>
            <button class="order-btn" onclick="addToOrder(${item.id}, '${item.name.replace(/'/g, "\\'")}', ${item.price})">
                Add to Order
            </button>
        `;
        fragment.appendChild(card);
    });

    container.appendChild(fragment);
}

// Filter menu by category with debouncing
let filterDebounceTimer;
function filterMenu(category) {
    clearTimeout(filterDebounceTimer);
    currentFilter = category;

    // Update active button with smooth transition
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Find and highlight the clicked button
    if (event && event.target) {
        event.target.classList.add('active');
    }

    // Debounce rendering for better performance
    filterDebounceTimer = setTimeout(() => {
        if (category === 'all') {
            renderMenu(allMenuItems);
        } else {
            const filtered = allMenuItems.filter(item => item.category === category);
            renderMenu(filtered);
        }

        // Smooth scroll to menu on mobile
        if (window.innerWidth <= 768) {
            const menuContainer = document.getElementById('menuContainer');
            if (menuContainer) {
                menuContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }, 100);
}

// Add item to order
function addToOrder(itemId, itemName, itemPrice) {
    const existing = order.find(i => i.id === itemId);

    if (existing) {
        existing.quantity += 1;
    } else {
        order.push({
            id: itemId,
            name: itemName,
            price: itemPrice,
            quantity: 1
        });
    }

    renderOrder();
    alert(`✓ ${itemName} added to order!`);
}

// Remove item from order
function removeItem(itemId) {
    order = order.filter(i => i.id !== itemId);
    renderOrder();
}

// Clear all items
function clearOrder() {
    if (order.length === 0) {
        showNotification('Order is empty!');
        return;
    }

    if (confirm('Clear all items from your order?')) {
        order = [];
        renderOrder();
    }
}

// Render order list
function renderOrder() {
    const list = document.getElementById('orderList');
    const totalEl = document.getElementById('totalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');

    list.innerHTML = '';
    let total = 0;

    if (order.length === 0) {
        list.innerHTML = '<li style="text-align: center; color: #999;">No items in order</li>';
        checkoutBtn.style.display = 'none';
        return;
    }

    order.forEach((item) => {
        total += item.price * item.quantity;

        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>
                Rs. ${item.price * item.quantity}
                <button class="remove-btn" onclick="removeItem(${item.id})">✖</button>
            </span>
        `;
        list.appendChild(li);
    });

    totalEl.textContent = total;
    checkoutBtn.style.display = 'block';
}

// Open checkout modal
function openCheckout() {
    if (order.length === 0) {
        showNotification('Add items to your order first!');
        return;
    }

    const modal = document.getElementById('checkoutModal');
    const summary = document.getElementById('orderSummary');
    let total = 0;

    summary.innerHTML = '<h3>Order Summary:</h3>';
    order.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        summary.innerHTML += `<p>${item.name} x${item.quantity} = Rs. ${itemTotal}</p>`;
    });

    document.getElementById('finalTotal').textContent = total;
    modal.style.display = 'block';
}

// Close checkout modal
function closeCheckout() {
    document.getElementById('checkoutModal').style.display = 'none';
}

// Submit order with loading state
let isSubmittingOrder = false;
function submitOrder() {
    if (isSubmittingOrder) return;

    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const submitBtn = document.querySelector('.btn-submit');

    if (!name || !phone) {
        alert('Please fill in all fields');
        return;
    }

    if (phone.length < 10) {
        alert('Please enter a valid phone number');
        return;
    }

    if (order.length === 0) {
        alert('Your order is empty!');
        return;
    }

    // Show loading state
    isSubmittingOrder = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '⏳ Placing Order...';
    submitBtn.disabled = true;

    let totalAmount = 0;
    order.forEach(item => {
        totalAmount += item.price * item.quantity;
    });

    const orderData = {
        customer_name: name,
        customer_phone: phone,
        total_amount: totalAmount,
        items: order
    };

    fetch(ORDERS_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                submitBtn.textContent = '✅ Order Placed!';
                setTimeout(() => {
                    order = [];
                    renderOrder();
                    closeCheckout();
                    window.location.href = `track.html?orderId=${data.order_id}`;
                }, 500);
            } else {
                alert('Error placing order: ' + (data.error || 'Unknown error'));
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                isSubmittingOrder = false;
            }
        })
        .catch(err => {
            console.error('Error:', err);
            alert('Error placing order: ' + err.message);
        });
}

// Show notification
function showNotification(message) {
    alert(message); // Simple notification - can be enhanced
}

// Setup slideshow
function setupSlideshow() {
    const images = [
        "images/slide1.jpg",
        "images/slide2.jpg",
        "images/slide3.jpg",
        "images/slide4.jpg"
    ];

    let index = 0;
    const slides = document.querySelectorAll(".slide");

    slides.forEach((slide, i) => {
        slide.style.backgroundImage = `url('${images[i % images.length]}')`;
    });

    if (slides.length > 0) {
        slides[0].classList.add("active");

        setInterval(() => {
            slides[index].classList.remove("active");
            index = (index + 1) % slides.length;
            slides[index].classList.add("active");
        }, 3000);
    }
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('checkoutModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}
