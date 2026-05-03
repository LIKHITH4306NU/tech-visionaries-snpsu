# Krishi Sahayak App

This project contains a Node.js backend with MongoDB integration for farmer users, orders, transactions, and ordered items.

## Setup

1. Copy `.env.example` to `.env`.
2. Set `MONGO_URI` to your MongoDB connection string.
3. Run `npm install`.
4. Start the server with `npm run dev`.

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/orders`
- `GET /api/orders`
- `POST /api/transactions`
- `GET /api/transactions`

## Notes

Passwords are hashed with bcrypt and authentication uses JWT.
