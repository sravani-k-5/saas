# StockFlow Backend API

Node.js Express API for the StockFlow inventory management system.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
DATABASE_URL="file:./dev.db"
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_me
SESSION_SECRET=your_session_secret_change_me
```

3. Run Prisma migrations:
```bash
npm run prisma:migrate
```

4. Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm start` - Start production server
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:reset` - Reset database (development only)

## API Documentation

See the main README.md for endpoint documentation.

## Database Schema

The database includes:
- **Users** - Authentication & organization assignment
- **Organizations** - Multi-tenant support
- **Products** - Inventory items with pricing & quantities
- **Settings** - Organization-level settings

## Authentication

Uses JWT tokens for API requests. Include in headers:
```
Authorization: Bearer <token>
```

Or use session-based auth for web requests.

## Error Handling

All endpoints return JSON with appropriate HTTP status codes:
- 200 - Success
- 400 - Bad request
- 401 - Unauthorized
- 404 - Not found
- 500 - Server error
