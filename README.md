# AirVault

AirVault is the web platform for **Advanced Air Parts Pty Ltd** (Guildford NSW 2161), a distributor of HVAC and refrigeration spare parts to licensed Australian tradespeople. It is built on the MERN stack, in TypeScript.

## Repository layout

| Folder | Contents |
| --- | --- |
| `client/` | React web app in TypeScript: Vite, Tailwind CSS v4, React Router |
| `backend/` | REST API in TypeScript: Express 4, MongoDB through Mongoose |

## Running the client

Requires Node.js 22.22 or newer.

```bash
cd client
npm install
npm run dev
```

Then open http://localhost:5173. In development, http://localhost:5173/ui-kit shows every shared component.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-checks, then builds for production into `client/dist` |
| `npm run preview` | Serves the production build locally |
| `npm run typecheck` | TypeScript type check only |
| `npm test` | Component and routing tests (Vitest + Testing Library) |
| `npm run lint` | ESLint |

## Running the backend

Requires Node.js 22.22 or newer and a MongoDB database: MongoDB Community Server on this computer, or a free MongoDB Atlas cluster.

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env`, fill in the values (see below), then start the API:

```bash
npm run dev
```

The API listens on http://localhost:5000. http://localhost:5000/api/health answers:

```json
{ "status": "ok", "database": "connected", "uptime": 12, "timestamp": "2026-12-23T07:41:59.306Z" }
```

If MongoDB cannot be reached, the server stops with "Could not connect to MongoDB" instead of starting.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs `src/server.ts` directly and restarts it when a file changes |
| `npm start` | Compiles `src/` into `dist/`, then runs the compiled API (`dist/server.js`) |
| `npm run build` | Compiles `src/` into `dist/` only |
| `npm run typecheck` | TypeScript type check of the API and its tests |
| `npm test` | API tests (Node test runner + Supertest). They run against a throwaway MongoDB that mongodb-memory-server downloads once (about 80 MB), so they need no MongoDB installed |
| `npm run lint` | ESLint |

### Environment variables (`backend/.env`)

Node loads `.env` itself (`--env-file-if-exists`), so there is no dotenv package. The server checks every value at startup and, if one is missing or invalid, refuses to start and says which.

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `PORT` | No | `5000` | Port the API listens on |
| `MONGODB_URI` | Yes | | `mongodb://` or `mongodb+srv://` connection string |
| `JWT_SECRET` | Yes | | Signs login tokens; at least 32 characters |
| `NODE_ENV` | No | `development` | `production` hides server error details from responses |
| `CORS_ORIGIN` | No | `http://localhost:5173` | Browser origins allowed to call the API, comma-separated |
| `TRUST_PROXY` | No | `0` | Proxies in front of the API in production, so rate limiting sees real client IPs |

## TypeScript

Both apps use TypeScript 6.0 in strict mode. TypeScript 7 is out, but typescript-eslint, which lints the code, supports only versions below 6.1 so far.

- **Client:** Vite compiles the `.tsx` files; `tsc` only checks types. `npm run build` stops if there is a type error.
- **Backend:** Node.js runs the `.ts` files directly by stripping the types, so `npm run dev` and the tests need no build step. Because of that, imports end in `.ts` and the code avoids TypeScript-only runtime features (enums, namespaces, constructor parameter properties); `erasableSyntaxOnly` in `tsconfig.json` enforces it. `npm run build` compiles to plain JavaScript in `dist/` for production.

## Shared layout components (task 2)

Paths are relative to `client/src`. Each component exports its props type, e.g. `ButtonProps`.

| Component | File | Props |
| --- | --- | --- |
| `Header` | `components/layout/Header.tsx` | `links`, `accountLink`, `phone`, `cartCount` |
| `Footer` | `components/layout/Footer.tsx` | `columns`, `company` |
| `StickyCallButton` | `components/layout/StickyCallButton.tsx` | `phone`, `label`, `shortLabel` |
| `MainLayout` | `components/layout/MainLayout.tsx` | None; wraps every route |
| `Button` | `components/ui/Button.tsx` | `variant`, `size`, `loading`, `leftIcon`, `rightIcon`, `fullWidth`, `as` |
| `Input` | `components/ui/Input.tsx` | `label`, `hint`, `error`, `leadingIcon`, `hideLabel`, plus any `<input>` prop |
| `Modal` | `components/ui/Modal.tsx` | `open`, `onClose`, `title`, `description`, `footer`, `size`, `closeOnBackdropClick` |

`Button` renders a `<button>` by default; with `as={Link}` it becomes a router link and TypeScript then requires a `to` prop.

Business details (legal name, ABN, address, phone, email) and every header and footer link are set in `client/src/config/site.ts`. The brand colours are the `brand` and `accent` tokens in `client/src/index.css`.

> **Before launch:** the ABN, phone number and email in `site.ts` are placeholders because the project brief did not include them. Replace them with the client's details.

## Backend structure (task 3)

Paths are relative to `backend/src`. A request goes route → controller → service.

| Path | Contents |
| --- | --- |
| `server.ts` | Startup: checks the settings, connects to MongoDB, mounts the middleware, listens on `PORT`, and closes cleanly on Ctrl+C |
| `app.ts` | The Express app: CORS, rate limiter, JSON body parser, `/api` routes, then the 404 and error handlers |
| `config/` | `env.ts` reads and checks the environment into a typed `Config`; `database.ts` connects Mongoose |
| `routes/` | `index.ts` gathers every route under `/api` |
| `controllers/` | Turn requests into responses (`health.controller.ts`) |
| `services/` | The logic controllers call (`health.service.ts`) |
| `middleware/` | `cors.ts`, `rateLimiter.ts` (300 requests per IP address per 15 minutes), `notFound.ts`, `errorHandler.ts` |
| `models/` | Mongoose models; empty until the feature tasks add products, users and orders |

| Endpoint | Response |
| --- | --- |
| `GET /api/health` | `200` with `"status": "ok"` while MongoDB is connected, otherwise `503` with `"status": "error"` |

Express stays on the 4.x line at 4.22.3. The task card names Express 4.19, but `npm audit` reports 7 known vulnerabilities (3 high) in 4.19.2, and 4.22.3 is the first release with all of them fixed. The Express 4 API is unchanged.
