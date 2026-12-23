# AirVault

AirVault is the web platform for **Advanced Air Parts Pty Ltd** (Guildford NSW 2161), a distributor of HVAC and refrigeration spare parts to licensed Australian tradespeople. It is built on the MERN stack, in TypeScript.

## Repository layout

| Folder | Contents |
| --- | --- |
| `client/` | React web app in TypeScript: Vite, Tailwind CSS v4, React Router |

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

## TypeScript

The client uses TypeScript 6.0 in strict mode. TypeScript 7 is out, but typescript-eslint, which lints the code, supports only versions below 6.1 so far. Vite compiles the `.tsx` files; `tsc` only checks types, and `npm run build` stops if there is a type error.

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
