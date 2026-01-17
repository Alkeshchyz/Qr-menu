# 🍽️ Royal Cafe QR Menu System

A complete QR code-based menu system for restaurants with customer ordering and admin management.

## Features

### Customer Features
- 📱 Responsive QR menu display
- 🔍 Filter menu by category (Veg, Non-Veg, Drinks, Desserts)
- 🛒 Shopping cart functionality
- ✅ Order checkout with customer details
- 📍 Real-time order tracking
- 📊 Order status updates (Pending → Preparing → Ready → Completed)

### Admin Features
- 👨‍💼 Admin login & authentication
- ➕ Add new menu items
- ✏️ Edit existing menu items
- 🗑️ Delete menu items
- 📋 View all orders
- 📊 Order status management

## Project Structure

```
qr-menu/
├── index.html              # Customer menu page
├── track.html             # Order tracking page
├── customer.js            # Customer-side JavaScript
├── style.css              # Customer styling
├── admin/
│   ├── login.html         # Admin login page
│   ├── dashboard.html     # Admin dashboard
│   ├── admin.js           # Admin functionality
│   └── admin.css          # Admin styling
├── backend/
│   ├── app.py             # Flask backend API
│   ├── requirements.txt    # Python dependencies
│   └── database.db        # SQLite database (auto-created)
└── images/               # Menu item images
```

## Setup Instructions

### Backend Setup

1. **Install Python dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Run the Flask server:**
   ```bash
   python app.py
   ```
   The API will be available at `http://127.0.0.1:5000`

### Frontend Setup

1. Open `index.html` in a web browser (customer menu)
2. Open `admin/login.html` for admin access

## Default Admin Credentials

- **Username:** `admin`
- **Password:** `admin123`

## API Endpoints

### Menu Management
- `GET /menu` - Get all menu items
- `POST /menu` - Add new menu item
- `GET /menu/<id>` - Get single menu item
- `PUT /menu/<id>` - Update menu item
- `DELETE /menu/<id>` - Delete menu item

### Orders
- `POST /orders` - Place new order
- `GET /orders` - Get all orders
- `GET /orders/<id>` - Get order details
- `PUT /orders/<id>` - Update order status

### Admin
- `POST /admin/login` - Admin login

## Database Schema

### Tables

**menu**
- id (int, primary key)
- name (text)
- price (int)
- category (text: veg, nonveg, drinks, dessert)

**orders**
- id (int, primary key)
- customer_name (text)
- customer_phone (text)
- total_amount (int)
- status (text: pending, preparing, ready, completed)
- created_at (timestamp)

**order_items**
- id (int, primary key)
- order_id (int, foreign key)
- menu_id (int, foreign key)
- quantity (int)
- price (int)

## How to Use

### For Customers

1. Scan the QR code or visit `index.html`
2. Browse the menu and select items by category
3. Click "Add to Order" to add items to cart
4. Adjust quantities using the order box
5. Click "Proceed to Checkout"
6. Enter your name and phone number
7. Click "Place Order"
8. You'll receive an order tracking link

### For Admin

1. Visit `admin/login.html`
2. Login with default credentials
3. Add, edit, or delete menu items
4. View all orders and update their status

## Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Python, Flask, Flask-CORS
- **Database:** SQLite3
- **Features:** Responsive Design, Real-time Updates

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Payment integration (Stripe, Razorpay)
- SMS notifications
- Email receipts
- Multiple admin accounts
- Analytics dashboard
- Special offers/discounts
- Table reservations
- Delivery tracking

## License

Free to use and modify.

## Support

For issues or questions, please contact the development team.
