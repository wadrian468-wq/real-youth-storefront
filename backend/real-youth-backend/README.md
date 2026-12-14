# REAL YOUTH WORLDWIDE MARKETPLACE - Backend API

Node.js Express API for the REAL YOUTH WORLDWIDE MARKETPLACE storefront.

## Stack

- **Runtime:** Node.js (>=18)
- **Framework:** Express
- **Database:** PostgreSQL via Prisma ORM
- **Auth:** JWT in HttpOnly cookies, bcrypt password hashing
- **Security:** Helmet, rate limiting, strict CORS allowlist

## Setup

1. Copy `.env.example` to `.env` and fill in:
   - `DATABASE_URL` – PostgreSQL connection string
   - `JWT_SECRET` – a strong random secret (e.g. `openssl rand -base64 64`)
   - `CORS_ORIGINS` – comma-separated list of allowed frontend origins

2. Install dependencies and generate Prisma client:
   ```
   npm install
   npx prisma generate
   npx prisma db push
   ```

3. Bootstrap the owner account:
   ```
   OWNER_EMAIL=owner@example.com OWNER_PASSWORD=your-strong-password npm run bootstrap-owner
   ```

4. Start the server:
   ```
   npm start
   ```

## API Routes

| Method | Path | Access | Description |
|--------|------|--------|-------------|
| GET | /api/health | Public | Health check |
| POST | /api/auth/register | Public | Customer registration |
| POST | /api/auth/login | Public | Customer login |
| POST | /api/auth/logout | Public | Logout (clears cookie) |
| GET | /api/auth/me | Authenticated | Current user info |
| POST | /api/analytics/heartbeat | Public | Visitor session heartbeat |
| GET | /api/analytics/owner | Owner | Dashboard analytics |
| GET | /api/products | Public | Active products list |
| POST | /api/products | Owner | Create product (inactive by default) |
| POST | /api/support/tickets | Public | Submit support ticket |
| GET | /api/support/tickets | Owner | List all support tickets |

## Deployment (Render)

See `render.yaml` at the repository root. The build command runs `npm install && npx prisma generate`. Set environment variables in the Render dashboard: `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGINS`.

## Honest Limitations

The following features are **NOT implemented** and this backend must **not** accept real payments or be launched publicly:

- **Email verification / password reset** – no email service is integrated
- **Checkout flow** – no cart, no order placement
- **PayPal integration** – no server-side create/capture/webhook endpoints
- **Refunds** – no refund processing
- **Supplier APIs (DSers, etc.)** – not connected
- **Carrier APIs** – no shipping rate tracking
- **Taxes** – no tax calculation
- **Frontend integration** – the storefront HTML files are not connected to this API yet
- **Products are inactive by default** – the owner must explicitly activate each product

This is a starter scaffold. No fake connected integrations, demo claims, or live service claims are made. No Shopify/DSers dependencies are included. No payment or supplier integrations are present.
