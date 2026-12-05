# Backend Ledger

## Requirements

- Node.js 20.19.0 or newer
- MongoDB connection string in `MONGO_URI`
- A strong `JWT_SECRET`

MongoDB must support transactions (for example, MongoDB Atlas or a replica set).

## Run locally

```sh
npm ci
npm start
npm test
```

The server listens on `PORT` (default `3000`) and exposes `GET /health`.

## Deploy

- **Vercel:** import the repository; `vercel.json` routes requests to the serverless entry point. Set `MONGO_URI` and `JWT_SECRET` in the project environment variables.
- **Render:** create a Blueprint from `render.yaml`; set the prompted `MONGO_URI` and `JWT_SECRET` values.

Email delivery additionally needs `EMAIL_USER`, `CLIENT_ID`, `CLIENT_SECRET`, and `REFRESH_TOKEN`.

To initialize the system account, run `npm run seed` once with `MONGO_URI` and a strong `SYSTEM_USER_PASSWORD` configured. Do not use a default or checked-in password.
