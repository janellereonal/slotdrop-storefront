# SlotDrop Storefront (Individual Finals)

ITMGT 45.03 · Janelle Reonal · tag `ia-b-v1.0`

## What it is

A three-screen storefront for **SlotDrop**, my group's business. SlotDrop lists released seats at real pottery and painting studios near Katipunan, so you can find an open class without messaging every studio. This is my solo build: my own Supabase project, repo and code. I share only the idea and the data with my group.

- **Home**: the value proposition, three workshops that still have seats, and a way into Browse.
- **List** (`#/workshops`): every workshop from Supabase, narrowed by a search box (workshop or studio name) and a category filter. Both live in the URL, so Back and Refresh keep them.
- **Detail** (`#/workshops/:id`): one workshop fetched by id, with a readable "not found" screen for a wrong id.

Every screen that fetches shows four states: **loading**, **empty** (says what was searched for), **error** (plain message and a Retry button that re-runs the call) and **ready**.

The one computed field is the **seat badge** ("Sold out" or "Only N seats left"), worked out in `viewmodels/CatalogViewModel.js` from `stock`.

## How to run it

1. Copy `config.example.js` to `config.js` and paste your project URL and **publishable** key (`sb_publishable_…`). Never the secret key.
2. Serve the folder over HTTP. Double-clicking `index.html` gives a blank page because Babel cannot fetch the View files from `file://`.
   ```bash
   python3 -m http.server 3000
   ```
   Then open http://localhost:3000 (Live Server also works). No npm, no build step.

## Rebuilding the database

In a blank Supabase project, open the SQL Editor and run `db/schema.sql`, then `db/seed.sql`. That creates the three tables, turns on Row Level Security and loads the 8 workshops.

## Tables

| Table | What it holds |
|---|---|
| `products` | One row per workshop: `sku`, `name`, `category` (handbuilding, wheel-throwing, painting), `studio`, `area`, `duration_minutes`, `price` in pesos, `stock` (seats released) |
| `orders` | Empty in this stage. Customer and totals for a booking |
| `order_items` | Empty in this stage. Which workshop, how many seats, unit price and line total |

The 8 studio names and peso prices are the studios' published per-person prices. Seat counts are simulated. Bumi & Ashe's mug-making is the **sold-out** row and AMT's hand-building (2 seats) is the **low-stock** row.

**Security:** RLS is on for all three tables. Only `products` has a read policy and a `grant select` to `anon`. `orders` and `order_items` have neither, so the publishable key cannot list anyone's orders.

## Architecture (MVVM)

| Layer | Files | Owns |
|---|---|---|
| Model | `models/supabase.js`, `CatalogModel.js`, `HomeModel.js`, `DetailModel.js` | Talking to Supabase. The only place the Supabase URL appears |
| ViewModel | `viewmodels/CatalogViewModel.js` (`useCatalog`), `HomeViewModel.js` (`useHome`), `DetailViewModel.js` (`useWorkshopDetail`), `useRequest.js`, `RouteViewModel.js` | State, the four states, the seat badge, actions like search and retry |
| View | `views/Catalog.js`, `Home.js`, `Detail.js`, `States.js`, and the app shell in `index.html` | Drawing one state. No fetch, no state, no rules |

Babel runs each View file as its own module, so View imports start from `index.html` and each View registers itself on `window.SlotDrop` before the app draws.

## Known limitations

- No booking or checkout yet, so `orders` and `order_items` stay empty.
- No automated tests; I checked the states by hand in the browser and DevTools.
- Babel compiles JSX in the browser on every load, so the first paint is slower than a built app.
- Free Supabase projects pause after about a week without traffic.

See `docs/`, `AIUsage.md` and `reflection.md`.
