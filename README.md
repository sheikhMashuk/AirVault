# AirVault

AirVault is the online trade counter for Advanced Air Parts Pty Ltd, an HVAC and refrigeration parts supplier in Guildford NSW 2161. Licensed tradespeople open a trade account and log in here.

It is a MERN project in plain JavaScript: MongoDB, Express, React and Node.js, with Tailwind CSS for styling, the Context API for login state and JWT for authentication.

## Tasks

| Task | Branch |
| --- | --- |
| Task 2: Common layout components | [task-2-layout-components](https://github.com/sheikhMashuk/AirVault/tree/task-2-layout-components) |
| Task 3: Backend structure | [task-3-backend-structure](https://github.com/sheikhMashuk/AirVault/tree/task-3-backend-structure) |
| Week 1: Setup and authentication | [week-1-setup-and-authentication](https://github.com/sheikhMashuk/AirVault/tree/week-1-setup-and-authentication) |

## Week 1: Setup and Authentication

| Requirement | Where it is |
| --- | --- |
| Public website | `client/public-website` |
| User panel | `client/user-panel` |
| Web admin | `client/web-admin` |
| Shared UI: Header, Footer, Button, Input, Modal | `client/shared-ui/src/components` |
| Express server | `backend/src/server.js`, `backend/src/app.js` |
| MongoDB connection | `backend/src/config/database.js` |
| CORS | `backend/src/app.js` |
| Rate limiter | `backend/src/middleware/rateLimiter.js` |
| User model | `backend/src/models/User.js` |
| Register and login | `backend/src/routes/authRoutes.js`, `backend/src/services/authService.js` |
| Health check | `backend/src/routes/healthRoutes.js`, `backend/src/services/healthService.js` |

## Run the project

You need Node.js 22.22 or newer and a MongoDB database, either installed on your computer or on MongoDB Atlas.

### 1. Start the API

```bash
cd backend
npm install
cp .env.example .env
```

In `backend/.env`, set `JWT_SECRET` to a random text of at least 32 characters. This command makes one:

```bash
node -p "require('crypto').randomBytes(32).toString('hex')"
```

If your database is not on this computer, change `MONGODB_URI` too. Then start the API at http://localhost:5000:

```bash
npm run dev
```

### 2. Start the apps

In a second terminal:

```bash
cd client
npm install
npm run dev
```

| App | Address | What it does |
| --- | --- | --- |
| Public website | http://localhost:5173 | Home, product ranges and contact pages |
| User panel | http://localhost:5174 | Open a trade account, log in and see the account |
| Web admin | http://localhost:5175 | Admin login and system status |

### 3. Open the web admin

Nobody can register as an admin. Open a trade account in the user panel, then run this in the `backend` folder with the same email:

```bash
npm run make-admin -- you@example.com
```

## API

| Request | Send | Answer |
| --- | --- | --- |
| `GET /api/health` | | `200` with `"status": "ok"`, or `503` when MongoDB is not connected |
| `POST /api/auth/register` | `name`, `businessName`, `abn`, `licenceNumber`, `email`, `password` | `201` with a token and the user |
| `POST /api/auth/login` | `email`, `password` | `200` with a token and the user |
| `GET /api/auth/me` | `Authorization: Bearer <token>` | `200` with the user |

- An ABN must pass the official ABN checksum. Use `51 824 753 556` for testing.
- Passwords are stored as bcrypt hashes and are never sent back.
- Each IP address can make 300 requests and 10 failed logins every 15 minutes.

## Business details

The ABN, phone number and email address in `client/shared-ui/src/config.js` are placeholders. Replace them with the real details before launch.
