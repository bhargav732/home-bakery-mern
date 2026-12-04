# Home Bakery Management System (MERN Stack)

A full-stack Home Bakery Management System built with **MongoDB, Express.js, React (Vite), and Node.js**. It supports both **Customers** (browsing the menu, placing custom/standard orders, tracking order status) and **Bakers/Admins** (dashboard analytics, order workflow management, menu management, and ingredient inventory with low-stock alerts).

## Features

- **Authentication & Roles**: JWT-based authentication with `customer` and `baker` (admin) roles.
- **Customer Storefront**: Browse bakery items by category, filter dietary tags, add items to cart, specify pickup/delivery date & custom cake notes, and track live order status.
- **Baker Dashboard**: Revenue summary, active order counts, low-stock ingredient alerts, and one-click order status updates (`Pending` → `Confirmed` → `Baking` → `Ready` → `Delivered`).
- **Menu Management**: Add, edit, toggle availability, or delete bakery products.
- **Ingredient Inventory**: Track raw ingredients (flour, butter, sugar, etc.), unit costs, and automatic low-stock alerts when quantity drops below reorder level.

## Project Structure

```text
home-bakery-mern/
├── backend/
│   ├── middleware/auth.js
│   ├── models/
│   │   ├── Ingredient.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── ingredientRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api/axios.js
        ├── components/Navbar.jsx
        ├── context/AuthContext.jsx
        ├── pages/
        │   ├── DashboardPage.jsx
        │   ├── InventoryPage.jsx
        │   ├── LoginPage.jsx
        │   ├── MenuPage.jsx
        │   ├── OrdersPage.jsx
        │   └── ProductsAdminPage.jsx
        ├── App.jsx
        ├── index.css
        └── main.jsx
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local instance or MongoDB Atlas URI)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MONGO_URI and JWT_SECRET
npm run seed   # Optional: seeds sample baker/customer accounts, menu items, and ingredients
npm run dev    # Starts Express server on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev    # Starts Vite dev server on http://localhost:5173
```

### Default Seeded Accounts (after `npm run seed`)
- **Baker (Admin):** `baker@homebakery.com` / `baker123`
- **Customer:** `customer@homebakery.com` / `customer123`
