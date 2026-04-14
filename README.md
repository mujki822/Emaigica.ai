# KaamWala Marketplace

Production-style full-stack starter for local physical workers marketplace (India-focused).

## Features Included
- Multi-page responsive UI (Homepage, workers, worker profile, jobs, post-job, dashboards, chat, booking tracking, login/signup, admin panel).
- Role-based flow placeholders for customer/worker/admin.
- API-ready Express routes for auth, workers, jobs, bookings, reviews, notifications.
- Trust & safety placeholders: verification, complaints, report system, safety/help pages.
- Payment/wallet/commission placeholders.
- Seeded realistic Indian demo data with INR rates.

## Data Models (in-memory seed, DB-ready)
- Users (customer/worker role)
- Workers
- Customers
- Categories
- Jobs
- Bookings
- Messages
- Reviews
- Notifications
- Admin Reports/Actions
- Verification documents placeholder
- Saved workers placeholder

## Run
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Suggested DB Migration
Move `src/data/seed.js` entities into PostgreSQL tables with Prisma/Sequelize and replace store functions.
