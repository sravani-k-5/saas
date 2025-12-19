# StockFlow MVP - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Frontend (React SPA)                         │
│                    http://localhost:3000                         │
│                                                                   │
│  ┌──────────┬───────────────┬────────────┬──────────────┐        │
│  │  Login   │    Signup     │ Dashboard  │  Products    │        │
│  │  Page    │    Page       │   Page     │    Page      │        │
│  └──────────┴───────────────┴────────────┴──────────────┘        │
│  ┌──────────────────────────────────────────────────────┐        │
│  │           Settings Page & Navigation Bar             │        │
│  └──────────────────────────────────────────────────────┘        │
│  ┌──────────────────────────────────────────────────────┐        │
│  │      Axios API Client (src/api/client.js)            │        │
│  │      - Automatic token injection                      │        │
│  │      - JWT authentication                             │        │
│  └──────────────────────────────────────────────────────┘        │
└─────────────────────────────────────────────────────────────────┘
                            ↓ HTTP
                    (Bearer Token in Header)
┌─────────────────────────────────────────────────────────────────┐
│                  Backend (Node.js + Express)                     │
│                   http://localhost:5000                          │
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐        │
│  │  Express Routes & Middleware                          │        │
│  │  - CORS enabled for localhost:3000                    │        │
│  │  - Session & JWT authentication                       │        │
│  │  - Request parsing (JSON)                             │        │
│  └──────────────────────────────────────────────────────┘        │
│                                                                   │
│  ┌──────────┬──────────┬────────────┬─────────────┐              │
│  │  Auth    │ Products │ Dashboard  │  Settings   │              │
│  │ Routes   │ Routes   │  Routes    │   Routes    │              │
│  └──────────┴──────────┴────────────┴─────────────┘              │
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐        │
│  │      Authentication Middleware (src/middleware)       │        │
│  │      - JWT verification                               │        │
│  │      - Extract userId & organizationId                │        │
│  │      - Attach to request for routes                   │        │
│  └──────────────────────────────────────────────────────┘        │
└─────────────────────────────────────────────────────────────────┘
                            ↓ Prisma ORM
┌─────────────────────────────────────────────────────────────────┐
│                    Database (SQLite)                             │
│                    File: dev.db                                  │
│                                                                   │
│  ┌────────────┬──────────────┬────────────┬──────────┐          │
│  │   Users    │ Organizations│ Products   │ Settings │          │
│  │            │              │            │          │          │
│  │ - id       │ - id         │ - id       │ - id     │          │
│  │ - email    │ - name       │ - orgId    │ - orgId  │          │
│  │ - password │ - lowStock   │ - name     │ - lowStock          │
│  │ - orgId    │   Threshold  │ - sku      │   Threshold         │
│  │            │ - createdAt  │ - desc     │          │          │
│  │            │ - updatedAt  │ - qty      │          │          │
│  │            │              │ - prices   │          │          │
│  │            │              │ - threshold│          │          │
│  └────────────┴──────────────┴────────────┴──────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### Authentication Flow
```
User Input (Email, Password)
        ↓
    Form (React)
        ↓
    API Client (Axios)
        ↓
    POST /api/auth/login
        ↓
    Auth Route (validate credentials)
        ↓
    Prisma Query (find user)
        ↓
    bcryptjs (compare password)
        ↓
    JWT Token Generation
        ↓
    Response + Token
        ↓
    localStorage (store token)
        ↓
    Protected Routes (redirect to dashboard)
```

### Product Create Flow
```
User Input (Form Data)
        ↓
    ProductsPage Form
        ↓
    API Client (POST /api/products)
        ↓
    Authentication Middleware (verify token)
        ↓
    Product Route (validate input)
        ↓
    Prisma (create record)
        ↓
    SQLite (insert row)
        ↓
    Response (new product data)
        ↓
    Front-end Update (refresh list)
        ↓
    Dashboard Refresh (new product in summary)
```

### Dashboard Load Flow
```
User Navigates to Dashboard
        ↓
    DashboardPage Component (useEffect)
        ↓
    API Client (GET /api/dashboard)
        ↓
    Auth Middleware (extract orgId from token)
        ↓
    Dashboard Route
        ↓
    Prisma Queries:
        - Count products per org
        - Sum quantities per org
        - Get organization defaults
        - Filter low stock items
        ↓
    Database Queries (SQLite)
        ↓
    Calculate Metrics:
        - totalProducts
        - totalQuantity
        - lowStockItems[]
        ↓
    JSON Response
        ↓
    React State Update
        ↓
    Render Summary Cards + Table
```

## Multi-Tenancy Implementation

```
User A (org-123)              User B (org-456)
    ↓                              ↓
Login with token              Login with token
    ↓                              ↓
JWT contains orgId-123        JWT contains orgId-456
    ↓                              ↓
GET /api/products             GET /api/products
    ↓                              ↓
    └─────────────────────────────┬──────────────────────┘
                                   ↓
                        Auth Middleware extracts orgId
                                   ↓
                   Prisma filters WHERE organizationId = ?
                                   ↓
        Only products from that org returned ✅
```

## File Organization

```
saas/
├── .github/
│   └── copilot-instructions.md     # Development guide
│
├── backend/                         # Node.js Server
│   ├── src/
│   │   ├── index.js                # Express server setup
│   │   ├── middleware/
│   │   │   └── auth.js             # JWT auth middleware
│   │   └── routes/
│   │       ├── auth.js             # Signup/Login
│   │       ├── products.js         # Product CRUD
│   │       ├── dashboard.js        # Dashboard summary
│   │       └── settings.js         # Settings mgmt
│   ├── prisma/
│   │   └── schema.prisma           # Database schema
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/                        # React App
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.js        # /login route
│   │   │   ├── SignupPage.js       # /signup route
│   │   │   ├── DashboardPage.js    # /dashboard route
│   │   │   ├── ProductsPage.js     # /products route
│   │   │   └── SettingsPage.js     # /settings route
│   │   ├── components/
│   │   │   └── ProtectedRoute.js   # Route guard
│   │   ├── api/
│   │   │   └── client.js           # Axios setup
│   │   ├── App.js                  # Main routing
│   │   ├── App.css                 # Global styles
│   │   └── index.js                # React root
│   ├── public/
│   │   └── index.html              # HTML template
│   ├── package.json
│   └── README.md
│
├── README.md                        # Project overview
├── STARTUP_GUIDE.md                 # Setup instructions
├── QUICK_REFERENCE.md               # Quick lookup
└── PRD_IMPLEMENTATION.md            # Feature checklist
```

## Technology Stack

### Backend
- **Runtime:** Node.js v18+
- **Framework:** Express.js (web server)
- **ORM:** Prisma (database layer)
- **Database:** SQLite (file-based)
- **Auth:** JWT tokens + bcryptjs
- **Middleware:** CORS, Express JSON parser
- **Session:** Express-session with file store

### Frontend
- **Library:** React 18
- **Routing:** React Router v6
- **HTTP:** Axios (with interceptors)
- **Styling:** CSS (custom)
- **Storage:** localStorage (for tokens)

### Development
- **Package Manager:** npm
- **Dev Server:** React Scripts (frontend), Nodemon (backend)
- **Version Control:** Git (with .gitignore)

## API Endpoints

### Authentication (No Auth Required)
```
POST   /api/auth/signup             Create new user & org
POST   /api/auth/login              Login & get token
```

### Products (Auth Required)
```
GET    /api/products                List all products for org
GET    /api/products/:id            Get single product
POST   /api/products                Create new product
PUT    /api/products/:id            Update product
DELETE /api/products/:id            Delete product
```

### Dashboard (Auth Required)
```
GET    /api/dashboard               Get summary & low stock
```

### Settings (Auth Required)
```
GET    /api/settings                Get org settings
PUT    /api/settings                Update settings
```

### Health (No Auth Required)
```
GET    /api/health                  API health check
```

## Security Features

1. **Authentication**
   - JWT tokens with 24-hour expiration
   - Passwords hashed with bcryptjs (10 rounds)
   - Secure token storage in localStorage

2. **Authorization**
   - Middleware validates token on protected routes
   - organizationId extracted from token
   - All queries filtered by organizationId

3. **Data Isolation**
   - Organization-scoped database queries
   - No cross-org data access
   - SKU uniqueness per organization

4. **Input Validation**
   - Required field validation
   - Email format validation
   - Numeric type validation
   - String length limits

5. **CORS Protection**
   - Enabled only for localhost:3000
   - Credentials allowed for local testing

## Performance Considerations

1. **Database Indexing**
   - organizationId indexed (fast queries)
   - SKU uniqueness constraint
   - Composite unique index on (organizationId, sku)

2. **Query Optimization**
   - Dashboard aggregates on query (not in code)
   - Minimal fields selected per query
   - Organized queries by relationship

3. **Frontend Optimization**
   - API client with request/response interceptors
   - Token caching in localStorage
   - Conditional rendering (no unnecessary DOM)
   - Search filtering on client-side

## Scalability Notes

Current MVP suitable for:
- ✅ Single-region deployment
- ✅ Hundreds to thousands of users
- ✅ SQLite for proto/demo (file-based)

For production scale (>10k users):
- Switch to PostgreSQL/MySQL
- Add caching layer (Redis)
- Implement database indexing strategy
- Add API rate limiting
- Implement query pagination
- Deploy across multiple regions

## Monitoring & Debugging

### Backend
- Express request logging can be added
- Prisma client logging via `debug` env var
- Database can be inspected via `npx prisma studio`

### Frontend
- React DevTools browser extension
- Network tab (API calls visible)
- Application tab (localStorage tokens)
- Console (errors visible)

### Database
- Direct SQLite access via `sqlite3 dev.db`
- Prisma Studio: `npx prisma studio`

---

**Architecture Status:** Production-Ready MVP
**Complexity:** Low (suitable for 6-hour build)
**Extensibility:** High (clear separation of concerns)
**Maintainability:** High (well-documented, modular)
