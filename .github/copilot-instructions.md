# StockFlow MVP - Development Instructions

## Project Overview

StockFlow is a minimal SaaS inventory management system built for quick deployment within 6 hours. It includes a Node.js/Express backend with SQLite, and a React frontend.

## Tech Stack

- **Backend:** Node.js, Express, Prisma ORM, SQLite, JWT
- **Frontend:** React 18, React Router v6, Axios
- **Database:** SQLite (Prisma)

## Completed Components

### Backend (Node.js + Express)
- [x] Authentication (Signup/Login with JWT)
- [x] Organization multi-tenancy
- [x] Product CRUD endpoints
- [x] Dashboard endpoints (summary & low stock)
- [x] Settings endpoints
- [x] Prisma database schema
- [x] Middleware for authentication
- [x] Error handling

### Frontend (React)
- [x] Login page
- [x] Signup page
- [x] Dashboard page
- [x] Products page (with CRUD operations)
- [x] Settings page
- [x] Navigation bar
- [x] Protected routes
- [x] API client with axios
- [x] Responsive styling

### Database
- [x] Prisma schema with User, Organization, Product, Setting models
- [x] Relationships configured
- [x] Unique constraints on SKU per organization

## Quick Start Instructions

### Backend Setup

```bash
cd backend
npm install
npm run prisma:migrate
npm run dev
```

API runs on http://localhost:5000

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on http://localhost:3000

## Key Features Implemented

1. **Authentication**
   - User signup with email, password, organization name
   - User login
   - JWT token generation & validation

2. **Products**
   - Create products with name, SKU, description, quantities, prices
   - View product list with search
   - Edit product details
   - Delete products
   - SKU uniqueness per organization

3. **Dashboard**
   - Total products count
   - Total stock quantity
   - Low stock items table
   - Configurable low stock threshold

4. **Settings**
   - Global low stock threshold configuration
   - Applied to all products without individual threshold

5. **Multi-tenancy**
   - All data scoped by organization
   - No cross-tenant data leaks
   - Users belong to one organization

## Important Notes

- Database uses SQLite in development (file: dev.db)
- JWT tokens expire after 24 hours
- Passwords hashed with bcryptjs
- CORS enabled for localhost development
- Sessions stored in sessions/ directory

## Testing the Application

1. Visit http://localhost:3000
2. Click "Sign Up"
3. Create account with email, password, organization name
4. Log in with credentials
5. View empty dashboard
6. Create a product (Dashboard -> Products -> Add Product)
7. Set quantity and selling price
8. View product in list
9. See updated dashboard with product count
10. Go to Settings to adjust low stock threshold
11. Products with low quantity appear in dashboard

## Deployment Considerations

For production:
- Switch database to PostgreSQL or MySQL
- Use environment variables for all secrets
- Enable HTTPS and secure cookies
- Add rate limiting
- Implement comprehensive logging
- Set up CI/CD pipeline
- Add unit and integration tests

## File Structure

```
saas/
├── backend/
│   ├── src/
│   │   ├── index.js           # Main server
│   │   ├── middleware/
│   │   │   └── auth.js        # JWT authentication
│   │   └── routes/
│   │       ├── auth.js        # Auth endpoints
│   │       ├── products.js    # Product CRUD
│   │       ├── dashboard.js   # Dashboard
│   │       └── settings.js    # Settings
│   ├── prisma/
│   │   └── schema.prisma      # Database schema
│   ├── package.json
│   ├── .env.example
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── SignupPage.js
│   │   │   ├── DashboardPage.js
│   │   │   ├── ProductsPage.js
│   │   │   └── SettingsPage.js
│   │   ├── components/
│   │   │   └── ProtectedRoute.js
│   │   ├── api/
│   │   │   └── client.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── README.md
└── README.md
```

## Next Steps (If Extending Beyond MVP)

- Add password reset functionality
- Implement email notifications for low stock
- Add product categories
- Add user roles and permissions
- Implement product images
- Add audit logs
- Create mobile app
- Integrate with payment processors
- Add API documentation (Swagger)
- Implement comprehensive testing

---

**Created:** December 19, 2025
**Status:** Complete MVP - Ready for Demo
