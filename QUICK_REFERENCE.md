# StockFlow MVP - Quick Reference

## Launch Commands

```bash
# Terminal 1 - Backend
cd backend && npm install && npm run prisma:migrate && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm install && npm start
```

## Default Low Stock Threshold
- Initial: 5 units
- Configurable in Settings page
- Applied to all products without individual threshold

## Test Account
- Email: demo@test.com
- Password: password123
- Org: My Test Store

## Database
- Location: `backend/dev.db`
- Type: SQLite
- Reset: `npm run prisma:reset` (in backend directory)

## URLs
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

## File Locations

### Backend Key Files
- Entry: `backend/src/index.js`
- Auth: `backend/src/routes/auth.js`
- Products: `backend/src/routes/products.js`
- Database Schema: `backend/prisma/schema.prisma`

### Frontend Key Files
- Entry: `frontend/src/index.js`
- App: `frontend/src/App.js`
- API Client: `frontend/src/api/client.js`
- Dashboard: `frontend/src/pages/DashboardPage.js`
- Products: `frontend/src/pages/ProductsPage.js`

## Navigation Bar Links
- Dashboard - View summary & low stock items
- Products - Manage inventory
- Settings - Configure threshold
- Logout - Exit application

## Product Form Fields
- Name* (required)
- SKU* (required, unique)
- Description (optional)
- Quantity on Hand (0+)
- Cost Price ($)
- Selling Price ($)
- Low Stock Threshold (units)

## Dashboard Metrics
- Total Products - Count of all items
- Total Stock - Sum of quantities
- Low Stock Items - Qty ≤ Threshold

## Key Features
✅ Multi-tenant (isolated by org)
✅ Product CRUD with validation
✅ Real-time dashboard
✅ Configurable alerts
✅ Search by name/SKU
✅ Secure authentication
✅ Responsive design

## Error Handling
- Forms show validation errors
- API failures display messages
- Network errors handled gracefully
- Unauthorized redirects to login

## Data Persistence
- SQLite database automatically saves all data
- Survives app restarts
- No manual backup needed for development

## No Authentication Required To View
- Nothing - all features require login

## Session Duration
- JWT tokens: 24 hours
- Session cookies: 24 hours
- Auto-logout after expiration

## Supported Operations
✅ Create, Read, Update, Delete products
✅ Adjust inventory quantities
✅ Search products
✅ Monitor low stock
✅ Configure settings
✅ Change organization name (in signup)

## Not Supported
❌ Password reset
❌ Multi-user organizations
❌ Product images
❌ Email notifications
❌ Import/export
❌ Advanced analytics
❌ Audit logs

## Port Configuration
- Backend: 5000 (configurable via PORT env var)
- Frontend: 3000 (set BROWSER=none if conflicts)

## Database Models
1. User (id, email, password, organizationId)
2. Organization (id, name, defaultLowStockThreshold)
3. Product (id, organizationId, name, sku, quantity, prices, threshold)
4. Setting (id, organizationId, defaultLowStockThreshold)

## Search Functionality
- Products: By name or SKU (case-insensitive)
- Real-time filtering on frontend
- No pagination (MVP)

## Validation Rules
- Email: Valid format
- Password: Min 6 characters
- SKU: Unique per organization
- Numbers: Positive values
- Required fields: Name, SKU

## Relationships
- User → Organization (1:1)
- Organization → Products (1:many)
- Organization → Settings (1:1)
- All data scoped by organizationId

---

**For detailed information, see:**
- STARTUP_GUIDE.md - Full setup & testing walkthrough
- .github/copilot-instructions.md - Development notes
- backend/README.md - API details
- frontend/README.md - Frontend details
