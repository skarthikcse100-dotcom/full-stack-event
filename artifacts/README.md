# Wedding Event Management Web App

A full-stack-ready React application with Customer, Admin, and Vendor portals.

## Features

- Role-based authentication and protected routes
- Customer, Admin, and Vendor portals
- Catalog for Decor, Catering, Photography, CCTV, and Invitations
- Booking creation and management
- Budget calculator with category allocation
- Payment ledger
- Printable/downloadable PDF invoice using jsPDF
- Wedding checklist
- Event calendar
- Seating plan with tables and guests
- Admin user, vendor, catalog, booking, payment, and report management
- Vendor service publishing, booking visibility, and availability checker
- MySQL schema in `server/schema.sql`

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Demo accounts

| Portal | Email | Password |
|---|---|---|
| Customer | customer@demo.com | demo123 |
| Admin | admin@demo.com | demo123 |
| Vendor | vendor@demo.com | demo123 |

## Production notes

The frontend currently persists data in `localStorage`, making it immediately runnable without a backend. For production, replace the context API calls with REST endpoints and use the included MySQL schema.

Recommended backend stack: Node.js + Express + MySQL2 + JWT authentication.

## MySQL setup

```bash
mysql -u root -p < server/schema.sql
```

The schema includes users, vendors, services, bookings, booking items, payments, checklist tasks, seating tables, guests, and vendor availability.
