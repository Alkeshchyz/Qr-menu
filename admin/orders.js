const ORDERS_API = "http://127.0.0.1:5000/orders";
let allOrders = [];
let currentFilter = 'all';
let autoRefreshInterval = null;
let isLoadingOrders = false;

// Load orders on page load
window.addEventListener('DOMContentLoaded', () => {
    loadOrders();
    toggleAutoRefresh();
    setupMobileOptimizations();
});

// Mobile performance optimizations
function setupMobileOptimizations() {
    // Prevent double-tap zoom
    document.addEventListener('touchstart', function() {}, { passive: true });
    
    // Handle refresh button for mobile
    const refreshBtn = document.querySelector('[onclick="loadOrders()"]');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function(e) {
            e.preventDefault();
            this.textContent = '⟳ Refreshing...';
            this.disabled = true;
            setTimeout(() => {
                this.textContent = '⟳ Refresh';
                this.disabled = false;
            }, 1000);
        });
    }
}

// Load all orders from API
function loadOrders() {
    if (isLoadingOrders) return;
    isLoadingOrders = true;

    fetch(ORDERS_API)
        .then(res => res.json())
        .then(data => {
            allOrders = data;
            renderOrders();
            isLoadingOrders = false;
        })
        .catch(err => {
            console.error('Error loading orders:', err);
            document.getElementById('ordersContainer').innerHTML = 
                '<p style="text-align: center; color: red; padding: 20px;">Error loading orders</p>';
            isLoadingOrders = false;
        });
}

// Render orders based on filter
function renderOrders() {
    const container = document.getElementById('ordersContainer');
    
    // Filter orders
    let filtered = allOrders;
    if (currentFilter !== 'all') {
        filtered = allOrders.filter(order => order.status === currentFilter);
    }

    if (filtered.length === 0) {
        container.innerHTML = '<div class="no-orders" style="padding: 20px; text-align: center; color: #999;">No orders found</div>';
        return;
    }

    // Sort by newest first
    filtered = filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    container.innerHTML = '';
    const fragment = document.createDocumentFragment();
    
    filtered.forEach(order => {
        const orderCard = createOrderCard(order);
        fragment.appendChild(orderCard);
    });

    container.appendChild(fragment);
}

// Create order card element
function createOrderCard(order) {
    const card = document.createElement('div');
    card.className = `order-card ${order.status}`;

    const date = new Date(order.created_at);
    const dateStr = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();

    let itemsHTML = '';
    // Get items for this order (fetch them if not already loaded)
    if (order.items) {
        order.items.forEach(item => {
            itemsHTML += `
                <div class="item">
                    <span>${item.name}</span>
                    <span class="item-qty">x${item.quantity}</span>
                    <span>Rs. ${item.quantity * item.price}</span>
                </div>
            `;
        });
    }

    const statusLabel = {
        'pending': '⏳ Pending',
        'preparing': '👨‍🍳 Preparing',
        'ready': '✅ Ready',
        'completed': '🎉 Completed'
    }[order.status];

    card.innerHTML = `
        <div class="order-header">
            <div>
                <div class="order-id">Order #${order.id}</div>
                <div class="order-date">${dateStr}</div>
            </div>
            <div class="order-status ${order.status}">${statusLabel}</div>
        </div>

        <div class="customer-info">
            <h4>Customer Information</h4>
            <p><strong>Name:</strong> ${order.customer_name}</p>
            <p><strong>Phone:</strong> ${order.customer_phone}</p>
        </div>

        <div class="order-items">
            <h4>Order Items</h4>
            ${itemsHTML || '<p style="color: #999;">No items available</p>'}
            <div class="order-total">Total: Rs. ${order.total_amount}</div>
        </div>

        <div class="order-actions" id="actions-${order.id}">
            ${getActionButtons(order.status, order.id)}
        </div>
    `;

    return card;
}

// Get action buttons based on current status
function getActionButtons(status, orderId) {
    let buttons = '';

    if (status === 'pending') {
        buttons += `<button class="status-btn btn-preparing" onclick="updateOrderStatus(${orderId}, 'preparing')">Start Preparing</button>`;
    } else if (status === 'preparing') {
        buttons += `<button class="status-btn btn-ready" onclick="updateOrderStatus(${orderId}, 'ready')">Mark as Ready</button>`;
    } else if (status === 'ready') {
        buttons += `<button class="status-btn btn-complete" onclick="updateOrderStatus(${orderId}, 'completed')">Mark as Completed</button>`;
    } else if (status === 'completed') {
        buttons += `<button class="status-btn btn-disabled" disabled>✓ Completed</button>`;
    }

    buttons += `<button class="status-btn btn-delete" onclick="deleteOrder(${orderId})">🗑️ Delete</button>`;

    return buttons;
}

// Update order status
function updateOrderStatus(orderId, newStatus) {
    fetch(`${ORDERS_API}/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert(`✓ Order #${orderId} status updated to ${newStatus}`);
                loadOrders();
            } else {
                alert('Error updating order status');
            }
        })
        .catch(err => {
            console.error('Error:', err);
            alert('Error updating order status');
        });
}

// Filter orders by status
function filterOrders(status) {
    currentFilter = status;

    // Update active button
    document.querySelectorAll('.status-filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    renderOrders();
}

// Toggle auto-refresh
function toggleAutoRefresh() {
    const checkbox = document.getElementById('autoRefresh');

    if (checkbox.checked) {
        // Start auto-refresh every 5 seconds
        autoRefreshInterval = setInterval(loadOrders, 5000);
        console.log('Auto-refresh enabled');
    } else {
        // Stop auto-refresh
        if (autoRefreshInterval) {
            clearInterval(autoRefreshInterval);
            autoRefreshInterval = null;
        }
        console.log('Auto-refresh disabled');
    }
}

// Clear filters and reset to all orders
function clearFilters() {
    currentFilter = 'all';
    
    // Update button styles
    document.querySelectorAll('.status-filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.status-filter-btn')[0].classList.add('active');
    
    // Re-render orders
    renderOrders();
}

// Delete order from history
function deleteOrder(orderId) {
    if (confirm('Are you sure you want to delete this order from admin view?')) {
        fetch(`${ORDERS_API}/${orderId}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'admin' })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert(`✓ Order #${orderId} removed from admin view`);
                loadOrders(); // Refresh the list
            } else {
                alert('Error deleting order: ' + data.error);
            }
        })
        .catch(err => {
            console.error('Error deleting order:', err);
            alert('Failed to delete order');
        });
    }
}
