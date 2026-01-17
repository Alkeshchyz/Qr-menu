# 🍽️ Royal Cafe QR Menu System - Complete Setup

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    ROYAL CAFE QR MENU                       │
└─────────────────────────────────────────────────────────────┘

              CUSTOMER SIDE                    RESTAURANT SIDE
              ═════════════════                ══════════════════

1. Scan QR Code                          1. Admin Login
   ↓                                        ↓
2. Browse Menu (index.html)              2. Manage Menu Items
   - View items with images                 (dashboard.html)
   - Filter by category                     - Add/Edit/Delete
   - Real-time prices                       ↓
   ↓                                     3. Track Orders
3. Add to Cart                              (orders.html)
   - Select quantity                        - Real-time updates
   ↓                                        - Change status
4. Checkout                                 - View customer info
   - Enter name & phone                     ↓
   ↓                                     4. Update Status
5. Place Order                              - Pending
   ↓                                        - Preparing
6. Get Order ID                             - Ready
   ↓                                        - Completed
7. Track Order (track.html)
   - Real-time status updates
   - See customer info
   - Auto-refresh every 10s
```

---

## 🚀 How Restaurant Owner Tracks Orders

### Step-by-Step Process:

#### STEP 1: Login to Admin
```
Go to: admin/login.html
Username: admin
Password: admin123
```

#### STEP 2: Open Orders Page
```
Click: "📋 View Orders" button
Or direct: admin/orders.html
```

#### STEP 3: Monitor Incoming Orders
```
Orders appear in "Pending" section
Shows:
- Order #ID
- Customer name & phone
- Items ordered with quantity
- Total amount
- Order time
```

#### STEP 4: Manage Order Status
```
As you work through each order:

[Pending Order] 
  ↓ Click "Start Preparing"
[Preparing...]
  ↓ Click "Mark as Ready"
[Ready for Pickup]
  ↓ Click "Mark as Completed"
[✓ Completed]
```

#### STEP 5: Customer Sees Live Updates
```
Customer's tracking page updates automatically:
⏳ Pending → 👨‍🍳 Preparing → ✅ Ready → 🎉 Completed
```

---

## 📊 Orders Management Features

### View & Filter
- ✅ See all orders or filter by status
- ✅ Sort by newest first (automatic)
- ✅ Real-time updates (auto-refresh every 5s)
- ✅ Manual refresh button

### Order Information
- Order ID & timestamp
- Customer name & phone
- Complete item list with quantities
- Total amount due
- Current status with color coding

### Status Management
```
STATUS COLORS:
🟡 PENDING    → Just received, not started
🔵 PREPARING  → Currently cooking
🟢 READY      → Done, awaiting pickup
⚫ COMPLETED   → Order finished
```

### Status Workflow
```
PENDING
   ↓
[Start Preparing]
   ↓
PREPARING
   ↓
[Mark as Ready]
   ↓
READY
   ↓
[Mark as Completed]
   ↓
COMPLETED
```

---

## 📱 Customer Experience Flow

### 1. Customer Orders
```
Customer scans QR → Opens index.html
Sees menu with images
Adds items to cart
Enters name & phone
Places order
Gets Order #ID
```

### 2. Receives Confirmation
```
✓ Order placed successfully!
Order ID: #1
Redirects to tracking page
```

### 3. Tracks Order in Real-Time
```
track.html?orderId=1 opens
Shows order details
Auto-updates every 10 seconds
Sees status change:
⏳ → 👨‍🍳 → ✅ → 🎉
```

---

## 🎯 Complete Workflow

```
TIME: 10:00 AM
────────────────────────────────────────────────────

CUSTOMER:
10:00 - Scans QR code
10:01 - Browses menu, adds items
10:02 - Places order (Order #1)
10:02 - Redirected to track.html
10:02 - Sees "⏳ Pending"

RESTAURANT:
10:02 - New order appears in orders.html
10:02 - Sees: Veg Momo x2, Fried Rice x1
10:02 - Clicks "Start Preparing"

CUSTOMER:
10:03 - Sees status change to "👨‍🍳 Preparing"

RESTAURANT:
10:10 - Food is ready
10:10 - Clicks "Mark as Ready"

CUSTOMER:
10:11 - Gets notification: "✅ Ready for Pickup"

RESTAURANT:
10:15 - Customer picks up order
10:15 - Clicks "Mark as Completed"

CUSTOMER:
10:16 - Sees "🎉 Completed" ✓
```

---

## 🔑 Key Access Points

### For Customers:
```
Menu:      c:\Users\V\Desktop\qr-menu\index.html
Track:     c:\Users\V\Desktop\qr-menu\track.html
```

### For Restaurant Owner:
```
Login:     c:\Users\V\Desktop\qr-menu\admin\login.html
Dashboard: c:\Users\V\Desktop\qr-menu\admin\dashboard.html
Orders:    c:\Users\V\Desktop\qr-menu\admin\orders.html  ⭐ MAIN
```

### Backend:
```
Running on: http://127.0.0.1:5000
API Base:   http://127.0.0.1:5000
```

---

## 💡 Pro Tips

### For Restaurant Owner:
1. **Keep orders.html open** during service hours
2. **Enable auto-refresh** to see orders instantly
3. **Use filters** to focus on one stage at a time
4. **Check phone number** if you need to clarify order
5. **Update status promptly** so customer knows progress

### For Better Service:
- Monitor "Pending" for new orders
- Keep "Preparing" page to see what's being cooked
- Use "Ready" to organize pickup
- Update "Completed" when handed over

### Busy Hour Management:
```
8:00-9:00 AM: Heavy breakfast orders
✓ Keep orders page open
✓ Filter by Pending
✓ Process systematically

12:00-1:00 PM: Lunch rush
✓ Multiple orders in Preparing
✓ Watch for items to go Ready
✓ Prepare pickup area

Evening:
✓ Same process
✓ Use phone to confirm with customers
```

---

## 📋 Checklist for First-Time Setup

- [ ] Backend running: `python app.py` in `backend/` folder
- [ ] Customer menu working: Open `index.html`
- [ ] Can browse items with images
- [ ] Can add items to cart
- [ ] Can place order with name & phone
- [ ] Order redirects to tracking page
- [ ] Admin login works with admin/admin123
- [ ] Can add menu items from dashboard
- [ ] Orders page shows all orders
- [ ] Can update order status
- [ ] Customer sees real-time updates

---

## 🎉 You're All Set!

Your complete QR menu system is ready to use:
- ✅ Customers can order via QR code
- ✅ Orders placed successfully
- ✅ Real-time order tracking
- ✅ Restaurant owner can manage all orders
- ✅ Live status updates for both sides
- ✅ Professional admin dashboard

**Happy serving! 🍽️**

---

Last updated: January 13, 2026
Version: 1.0 - Full Release
