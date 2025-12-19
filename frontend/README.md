# StockFlow Frontend

React SPA for the StockFlow inventory management system.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file (optional):
```
REACT_APP_API_URL=http://localhost:5000/api
```

3. Start development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Project Structure

```
src/
├── pages/           - Page components (Login, Dashboard, Products, etc)
├── components/      - Reusable components
├── api/             - API client configuration
├── App.js           - Main app component
├── App.css          - Global styles
└── index.js         - Entry point
```

## Pages

1. **Login** (`/login`) - User authentication
2. **Signup** (`/signup`) - Create new account
3. **Dashboard** (`/dashboard`) - Overview & low stock alerts
4. **Products** (`/products`) - CRUD operations for products
5. **Settings** (`/settings`) - Configure low stock threshold

## Features

- ✅ User authentication with JWT
- ✅ Protected routes
- ✅ Product management (Create, Read, Update, Delete)
- ✅ Search functionality
- ✅ Dashboard with summary cards
- ✅ Low stock alerts
- ✅ Responsive design
- ✅ Error handling

## Styling

Uses custom CSS with a clean, professional design. Colors:
- Primary: #3498db (Blue)
- Dark: #2c3e50 (Dark Blue)
- Danger: #e74c3c (Red)
- Success: #27ae60 (Green)
- Light: #ecf0f1 (Light Gray)

## API Integration

API client configured in `src/api/client.js` with:
- Base URL: `http://localhost:5000/api`
- Automatic token injection in headers
- CORS support

## Building for Production

```bash
npm run build
```

Creates optimized build in `build/` folder ready for deployment.
