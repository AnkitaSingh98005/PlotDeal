# PlotDeal

A full-stack property dealing app for buyers, dealers, and admins to search, list, and manage land/plot listings.

## Project Structure

```
PlotDeal/
├── data/          # Mock JSON data (replace with DB later)
├── backend/       # Express.js REST API
└── frontend/      # React Native (Expo) mobile app
```

## Quick Start

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

API runs at `http://localhost:5000`

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

Use Expo Go on your device or an emulator.

## Demo Accounts

All seed users use password: **password123**

| Role   | Email              |
|--------|--------------------|
| Admin  | admin@plotdeal.com |
| Buyer  | rahul@email.com    |
| Buyer  | priya@email.com    |
| Dealer | vikram@plots.com   |
| Dealer | anita@lands.com    |

## API Endpoints

- `POST /api/auth/register` — Register
- `POST /api/auth/login` — Login
- `GET /api/plots` — Search/filter plots
- `GET /api/plots/:id` — Plot details
- `POST /api/plots` — Create listing (dealer)
- `PUT /api/plots/:id` — Update listing
- `DELETE /api/plots/:id` — Delete listing
- `POST /api/favorites` — Add favorite
- `GET /api/favorites/:userId` — Get favorites
- `POST /api/inquiries` — Contact dealer
- `GET /api/inquiries/dealer/:dealerId` — Dealer inquiries
- `POST /api/requirements` — Post requirement
- `GET /api/requirements` — List requirements
- `GET /api/admin/users` — All users (admin)
- `PATCH /api/admin/dealers/:id/verify` — Verify dealer
- `PATCH /api/admin/plots/:id/approve` — Approve listing
- `PATCH /api/admin/plots/:id/reject` — Reject listing

## Database Migration

The `backend/src/config/db.js` file uses JSON file storage. To migrate to MongoDB or PostgreSQL:

1. See `data/config/db.config.example.js` for connection templates
2. Replace `readCollection`/`writeCollection` in `db.js` with real DB queries
3. Uncomment DB env vars in `.env`

## Tech Stack

- **Backend:** Node.js, Express, JWT, bcrypt
- **Frontend:** React Native, Expo, React Navigation
- **Data:** JSON files (mock DB)
