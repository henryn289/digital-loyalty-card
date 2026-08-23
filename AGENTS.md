# AGENTS.md

## What this app does

Digital stamp-card loyalty system for a salon or small shop. Staff look up a customer by phone number; if found, they can tap stamp slots on a 10-slot card to record a visit. If no customer is found after typing at least 3 characters, an add-customer form appears.

There is no authentication. The app is designed for use on a single till or tablet — not a customer-facing self-service interface.

## Stack

- **Frontend**: React 18, TypeScript, Vite, TanStack Query v5, Tailwind CSS v4, Superagent
- **Backend**: Express 4, Knex 2, SQLite3 (dev) — entry point `server/index.ts`
- **Testing**: Vitest, React Testing Library, Supertest, nock

## Running locally

```bash
npm install
npm run knex migrate:latest   # creates customers table
npm run knex seed:run         # loads 6 sample customers
npm run dev                   # client :5173, server :3000
```

Other scripts: `npm test`, `npm run lint`, `npm run format`, `npm run build`.

## Where things live

```
models/customer.ts          — CustomerData and Customer interfaces (shared shape)
client/
  index.tsx                 — React entry point
  apis/customers.ts         — Superagent API client (getCustomerByPhone, addCustomer, addStamps)
  components/
    App.tsx                 — Root: manages phoneQuery state, drives LoyaltyCard + PhoneSearch + AddCustomer
    PhoneSearch.tsx         — Controlled input; fires from 3rd character
    LoyaltyCard.tsx         — 10-slot stamp card; handles pending → confirm flow
    AddCustomer.tsx         — Stub (renders placeholder text only)
  styles/index.css

server/
  index.ts                  — Express app entry; mounts router at /api/v1/customers
  server.ts                 — Express app setup (express.json, static serving, router mount)
  routes/customers.ts       — GET /, POST /, PATCH /:id/stamp
  db/
    connection.ts           — Knex singleton
    customers.ts            — DB functions: getCustomerByPhone, addCustomer, addStamps
    knexfile.js
    migrations/             — one migration: creates customers table
    seeds/                  — 6 seeded customers
```

## API

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/v1/customers?phone=<query>` | Find customer by partial phone number |
| POST | `/api/v1/customers` | Create new customer |
| PATCH | `/api/v1/customers/:id/stamp` | Add stamps; body: `{ count: number }` |

## Data model

Table `customers`: `id`, `name`, `phone` (NOT NULL), `email` (nullable), `total_stamps` (integer, default 0).

Phone numbers are normalised on both read and write: non-digits stripped, leading `64` converted to `0`. Seeds must store already-normalised numbers.

The card cycles in groups of 10 (`totalStamps % 10`). There is no reward-redemption logic yet.

## What's not built yet

- `AddCustomer.tsx` is a stub — renders a placeholder `<div>` with no form or mutation
- No reward tracking or redemption flow
- No tests exist yet
- No authentication or role-based access
- Tailwind classes are not yet applied to components (markup uses plain `<div>` wrappers)
