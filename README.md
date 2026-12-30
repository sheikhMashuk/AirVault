# AirVault

AirVault is the online trade counter for Advanced Air Parts Pty Ltd, an HVAC and refrigeration parts supplier in Guildford NSW 2161.

## Task 2: Common Layout Components

The components are in `client/shared-ui/src/components`. They are React components in plain JavaScript, styled with Tailwind CSS, and the website in `client/public-website` uses all of them.

| Component | Props | Where to see it |
| --- | --- | --- |
| `Header` | `links` (each with `label` and `to`), `children` for the buttons | Top of every page. On small screens a menu button replaces the links. |
| `CallButton` | | Bottom right corner, stays in place while the page scrolls |
| `Footer` | | Bottom of every page, with the Guildford address and ABN |
| `Button` | `variant` (`primary` or `secondary`), `loading`, `to` or `href` for links | Header, Home page and Contact page |
| `Input` | `label`, `hint`, `error` and any `<input>` attribute | Contact page, under "Ask about a part" |
| `Modal` | `open`, `onClose`, `title`, `footer` | Contact page, under "Ask about a part" |

## Run the project

You need Node.js 22.22 or newer.

```bash
cd client
npm install
npm run dev
```

Then open http://localhost:5173.

## Business details

The ABN, phone number and email address in `client/shared-ui/src/config.js` are placeholders. Replace them with the real details before launch.
