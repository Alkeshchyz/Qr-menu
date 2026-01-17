# Restaurant Owner - Order Management Guide

## How to Track Customer Orders

### Step 1: Login to Admin Dashboard
1. Open your browser and go to: `admin/login.html`
2. Enter credentials:
   - **Username:** `admin`
   - **Password:** `admin123`
3. Click "Login"

### Step 2: Access Orders Management
After logging in to the admin dashboard, you'll see two main sections:

#### A. Menu Management (Top)
- Add, edit, or delete menu items
- Update prices and categories

#### B. Orders Management (New!)
- Click the **"📋 View Orders"** button in the top right
- This takes you to the orders tracking page

---

## Orders Management Page Features

### Real-Time Order Tracking
- ✅ **Auto-Refresh:** Orders automatically update every 5 seconds
- 🔄 **Manual Refresh:** Click "Refresh Now" button anytime
- ⏱️ **Toggle Auto-Refresh:** Uncheck to turn off automatic updates

### Filter Orders by Status
Click any status button to filter:
- **All Orders** - View every order
- **⏳ Pending** - New orders awaiting your attention
- **👨‍🍳 Preparing** - Orders currently being cooked
- **✅ Ready** - Orders ready for pickup
- **🎉 Completed** - Finished orders

### Order Information Displayed
Each order card shows:
- **Order Number** (#1, #2, etc.)
- **Order Time** - When customer placed the order
- **Customer Name** - Who ordered
- **Customer Phone** - Contact number
- **Order Items** - What they ordered with quantities
- **Total Amount** - Payment due
- **Current Status** - Color-coded status indicator

### Update Order Status
As you work through each order, update its status:

1. **Pending → Preparing**
   - When you start cooking the order
   - Click "Start Preparing" button

2. **Preparing → Ready**
   - When the order is finished
   - Click "Mark as Ready" button

3. **Ready → Completed**
   - When customer picks up or receives order
   - Click "Mark as Completed" button

---

## Workflow Example

```
CUSTOMER PLACES ORDER
        ↓
    📱 Customer sees order confirmation
    📱 Gets order ID (e.g., #1)
    📱 Redirected to tracking page
        ↓
RESTAURANT OWNER:
1. Opens admin/orders.html
2. Sees new order in "Pending" section
3. Reads: Customer "John Doe" Phone "9841234567"
4. Sees items: Momo x2, Fried Rice x1
5. Clicks "Start Preparing"
6. Order moves to "Preparing" status
        ↓
7. [Cook the order]
8. Clicks "Mark as Ready"
9. Order moves to "Ready" status
        ↓
CUSTOMER SEES LIVE UPDATE:
📱 Track page updates instantly
📱 Sees status: "Ready for Pickup"
📱 Comes to collect
        ↓
10. Restaurant clicks "Mark as Completed"
11. Order marked as done
📱 Customer sees: "Completed" ✓
```

---

## Status Colors Explained

| Status | Color | Meaning |
|--------|-------|---------|
| Pending | 🟡 Yellow | Order just received, not started |
| Preparing | 🔵 Blue | Order is being cooked |
| Ready | 🟢 Green | Order is ready for pickup |
| Completed | ⚫ Gray | Order has been picked up/delivered |

---

## Tips for Restaurant Owners

### 📱 Best Practice Workflow
1. **Morning:** Start with fresh database (optional)
2. **Throughout day:**
   - Keep orders page open in a tab
   - Watch for new orders appearing in "Pending"
   - Process orders systematically
   - Update status as you progress

### ⚙️ Useful Features
- **Auto-refresh:** Keeps you updated without clicking
- **Phone number:** Call customer if there's an issue
- **Order breakdown:** See exactly what each customer ordered
- **Real-time sync:** Both you and customer see updates instantly

### 🎯 Managing Multiple Orders
- Filter by status to focus on one stage
- Sort by newest first (automatic)
- See total amount to know payment due
- Track busy hours by order timestamps

### 📊 Order Statistics
You can track:
- Total pending orders
- How many you're currently preparing
- How many are ready for pickup
- Daily order completion rate

---

## Troubleshooting

### Orders not updating?
1. Check auto-refresh is enabled
2. Click "Refresh Now" button
3. Make sure browser has internet connection

### Can't see new orders?
1. Filter might be set to "Completed" only
2. Click "All Orders" to see everything
3. Try manual refresh

### Need to change order status?
1. Find the order card
2. Click the appropriate status button
3. Order updates instantly
4. Customer sees update in real-time

---

## Quick Access Links

- **Customer Menu:** `index.html`
- **Track Order:** `track.html?orderId=1` (after placing order)
- **Admin Login:** `admin/login.html`
- **Admin Dashboard:** `admin/dashboard.html`
- **Orders Management:** `admin/orders.html` ← **YOU ARE HERE**

---

## API Endpoints (For Advanced Users)

- `GET /orders` - Get all orders with items
- `GET /orders/<id>` - Get specific order details
- `PUT /orders/<id>` - Update order status
- `GET /menu` - View all menu items
- `POST /menu` - Add new menu item
- `PUT /menu/<id>` - Update menu item
- `DELETE /menu/<id>` - Delete menu item

---

**Last Updated:** January 13, 2026
**Version:** 1.0
