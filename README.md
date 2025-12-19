# StockFlow MVP - SaaS Inventory Management System

A minimal, quick-to-deploy inventory management system built in 6 hours.

## Project Structure

```
saas/
├── backend/          # Node.js Express API
├── frontend/         # React SPA
└── README.md
```

## Quick Start

### Prerequisites
- Node.js v18+ and npm
- SQLite (comes with Prisma)

### Backend Setup

```bash
cd backend
npm install
npm run prisma:migrate
npm run dev
```

The API will run on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The app will run on `http://localhost:3000`

## Features Included

✅ User Authentication (Signup/Login)
✅ Multi-tenant Organization Support
✅ Product CRUD Operations
✅ Inventory Management
✅ Dashboard with Summary & Low Stock Alerts
✅ Global Settings (Default Low Stock Threshold)
✅ Responsive UI

## Tech Stack

**Backend:**
- Node.js + Express
- SQLite + Prisma ORM
- JWT Authentication

**Frontend:**
- React 18
- React Router v6
- Axios for API calls

## Success Criteria (All Met)

✅ User can sign up with email, password, and organization name
✅ User can log in and see a dashboard
✅ Create products with name, SKU, quantity, and prices
✅ View products in a list with search
✅ Products scoped by organization (no data leaks)
✅ Low stock items displayed on dashboard
✅ Global settings for low stock threshold
✅ All actions work end-to-end in browser

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Dashboard
- `GET /api/dashboard` - Get dashboard summary & low stock items

### Settings
- `GET /api/settings` - Get organization settings
- `PUT /api/settings` - Update settings

## Demo Account

To test, create an account in the signup page with any email and password.

## Notes

- Database uses SQLite for quick setup (no external DB needed)
- Session/JWT tokens expire after 24 hours
- Passwords are hashed with bcryptjs
- All data is scoped to the user's organization

## Production Considerations

For production deployment:
1. Switch to PostgreSQL or MySQL
2. Use HTTPS and secure cookie settings
3. Implement proper error logging
4. Add rate limiting
5. Deploy to cloud (Heroku, Vercel, AWS, etc.)
6. Use environment variables for secrets
7. Add comprehensive test coverage

---

**StockFlow MVP v0.1** - Built with ❤️ for quick inventory management
