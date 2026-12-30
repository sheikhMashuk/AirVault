# AirVault

AirVault is the online trade counter for Advanced Air Parts Pty Ltd, an HVAC and refrigeration parts supplier in Guildford NSW 2161.

## Task 3: Backend Structure

An Express API in plain JavaScript, connected to MongoDB through Mongoose. Everything is in `backend/src`:

| Path | What it does |
| --- | --- |
| `server.js` | Connects to MongoDB, then starts the API on port 5000 |
| `app.js` | Mounts CORS, the rate limiter, the JSON parser and the routes |
| `config/` | `env.js` reads `PORT`, `MONGODB_URI` and `JWT_SECRET`. `database.js` connects Mongoose. |
| `models/` | `User.js`, a customer's trade account |
| `routes/` | `healthRoutes.js`, the `/api/health` route |
| `controllers/` | `healthController.js` sends the answer |
| `services/` | `healthService.js` checks the MongoDB connection |
| `middleware/` | `rateLimiter.js` allows 300 requests per IP address every 15 minutes. `errorHandler.js` answers errors as JSON. |

## Run the API

You need Node.js 22.22 or newer and a MongoDB database, either installed on your computer or on MongoDB Atlas.

```bash
cd backend
npm install
cp .env.example .env
```

In `backend/.env`, set `JWT_SECRET` to a random text of at least 32 characters. This command makes one:

```bash
node -p "require('crypto').randomBytes(32).toString('hex')"
```

If your database is not on this computer, change `MONGODB_URI` too. Then start the API:

```bash
npm run dev
```

Open http://localhost:5000/api/health. When MongoDB is connected, it answers with status 200:

```json
{ "status": "ok", "database": "connected", "uptime": 12 }
```

## Run the website from task 2

```bash
cd client
npm install
npm run dev
```

Then open http://localhost:5173.

## Business details

The ABN, phone number and email address in `client/shared-ui/src/config.js` are placeholders. Replace them with the real details before launch.
