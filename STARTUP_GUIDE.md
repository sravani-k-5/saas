# 🚀 StockFlow MVP - Startup Guide

## Everything You Need to Launch the App

This guide will get you from zero to a fully running inventory management system in minutes.

## System Requirements

- Node.js v18 or higher
- npm (comes with Node.js)
- A terminal/command prompt
- A web browser

## Quick Start (2 Terminals)

### Terminal 1: Start Backend API

```bash
cd c:\Users\sravani\Desktop\saas\backend
npm install
npm run prisma:migrate
npm run dev
```

Expected output:
```
StockFlow API running on port 5000
```

### Terminal 2: Start Frontend

```bash
cd c:\Users\sravani\Desktop\saas\frontend
npm install
npm start
```

Expected output:
```
Local:            http://localhost:3000
```

The app will automatically open in your browser at `http://localhost:3000`

## Step-by-Step Testing

### 1. Create Account
- Click "Sign Up" button
- Fill in:
  - Email: `demo@test.com`
  - Organization: `My Test Store`
  - Password: `password123`
  - Confirm Password: `password123`
- Click "Sign Up"

### 2. Login
- You should be redirected to Dashboard automatically
- Or click "Login" and use the same credentials

### 3. Create First Product
- Click "Products" in navigation
- Click "+ Add Product"
- Fill in:
  - Product Name: `Laptop`
  - SKU: `LAPTOP-001`
  - Quantity on Hand: `5`
  - Selling Price: `899.99`
  - Low Stock Threshold: (leave empty for default)
- Click "Create Product"

### 4. View Dashboard
- Click "Dashboard" in navigation
- You should see:
  - Total Products: 1
  - Total Stock: 5
  - Low Stock Items: 0

### 5. Create Low Stock Item
- Click "Products"
- Click "+ Add Product" again
- Fill in:
  - Product Name: `Mouse`
  - SKU: `MOUSE-001`
  - Quantity on Hand: `2`
  - Selling Price: `25.99`
- Click "Create Product"

### 6. Check Low Stock Alert
- Click "Dashboard"
- You should see:
  - Total Products: 2
  - Total Stock: 7
  - Low Stock Items: 1
- The "Mouse" should appear in the low stock table

### 7. Manage Settings
- Click "Settings"
- Change "Default Low Stock Threshold" to `3`
- Click "Save Settings"
- Go back to "Dashboard" - Mouse should no longer be low stock
- Go to "Products" and create a product with quantity 2
- Return to "Dashboard" - new product should show as low stock

### 8. Edit & Delete Products
- Click "Products"
- Click pencil icon (✏️) to edit any product
- Make changes and click "Update Product"
- Click trash icon (🗑️) to delete
- Confirm deletion

## Database Persistence

Your data is stored in `backend/dev.db` (SQLite database). It persists between:
- Page refreshes ✅
- Browser restarts ✅
- Backend restarts ✅

To reset the database (start fresh):
```bash
cd backend
npm run prisma:reset
```

Then create new test data.

## Troubleshooting

### "Port 5000 already in use"
- Another app is using port 5000
- Solution: `npm run dev -- --port 5001`

### "Port 3000 already in use"
- Another app is using port 3000
- Solution: Set `PORT=3001` before `npm start`

### "API connection refused"
- Make sure backend is running on port 5000
- Check that both terminals are showing no errors
- Try `curl http://localhost:5000/api/health` to test

### "Database error"
- Delete `backend/dev.db`
- Run `npm run prisma:migrate` again
- This creates a fresh database

### "Module not found"
- Make sure you ran `npm install` in both directories
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## Features Walkthrough

### ✅ Authentication
- Signup creates a new organization
- Login is secure with JWT tokens
- Each organization has isolated data
- No passwords are stored in plain text

### ✅ Products
- Create products with name, SKU, prices
- Each SKU must be unique per organization
- Edit any product information
- Delete products with confirmation
- Search by name or SKU

### ✅ Dashboard
- Real-time product count
- Real-time inventory total
- Low stock alerts based on threshold
- Configurable per-product or globally

### ✅ Inventory Management
- Track quantity on hand
- Update quantities in product edit
- See inventory value (cost price × quantity)
- Monitor stock levels at a glance

### ✅ Settings
- Configure organization-wide low stock threshold
- Applied automatically to all products
- Change anytime without affecting data

## API Endpoints (For Reference)

### Auth
- `POST /api/auth/signup` → Create account
- `POST /api/auth/login` → Login user

### Products
- `GET /api/products` → List all products
- `POST /api/products` → Create product
- `PUT /api/products/:id` → Update product
- `DELETE /api/products/:id` → Delete product

### Dashboard
- `GET /api/dashboard` → Get summary & low stock items

### Settings
- `GET /api/settings` → Get settings
- `PUT /api/settings` → Update settings

## Development Commands

```bash
# Backend
cd backend
npm run dev                  # Development with hot reload
npm start                    # Production mode
npm run prisma:migrate      # Run database migrations
npm run prisma:generate     # Regenerate Prisma client
npm run prisma:reset        # Reset database (dev only)

# Frontend
cd frontend
npm start                    # Development with hot reload
npm run build               # Create production build
npm test                    # Run tests
```

## Performance Tips

- Database queries are optimized for single organization
- Products are indexed by organization ID
- SKU is unique per organization (prevents duplicates)
- Dashboard only loads relevant data
- Frontend caches auth token in localStorage

## Security Features

✅ Passwords hashed with bcryptjs
✅ JWT tokens expire after 24 hours
✅ Organization isolation (no cross-org data)
✅ Protected routes require authentication
✅ Input validation on forms
✅ CORS configured for development

## What's NOT Included (Out of Scope MVP)

❌ Email notifications
❌ File uploads/images
❌ Multi-user support
❌ Advanced reporting/analytics
❌ Audit logs
❌ Payment processing
❌ API keys for external access
❌ Mobile app
❌ Multi-warehouse support

## Next Steps After Testing

1. **Deploy to production** - Use Vercel, Netlify, Heroku, AWS, etc.
2. **Switch database** - Use PostgreSQL or MySQL instead of SQLite
3. **Add more features** - Based on user feedback
4. **Implement testing** - Jest, React Testing Library
5. **Add documentation** - API docs, user guide
6. **Monitor performance** - Add logging and analytics

## Support

If you run into issues:
1. Check the error message in the terminal
2. Review the Troubleshooting section above
3. Check `.github/copilot-instructions.md` for details
4. Review the backend/README.md and frontend/README.md

---

**Status:** ✅ Ready to Demo
**Build Time:** ~6 hours
**Last Updated:** December 19, 2025

Happy Inventory Management! 📊
