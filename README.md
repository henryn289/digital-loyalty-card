# Digital Loyalty Card

A digital replacement for the paper stamp card, built for a real business rather than as a course exercise.

I co-own two nail salons in Auckland. We hand out physical loyalty cards, customers lose them, and we have no idea who our regulars are. This is the fix: staff look a customer up by phone number, tap to add stamps, and the card lives in the database instead of a wallet.

**Status: MVP in progress.** Working end to end for the core loop. Not deployed, no authentication, no tests yet. See [Known gaps](#known-gaps).

This is the first of three planned implementations. Once the MVP is complete I'm rebuilding the same product in React Native, then Next.js, keeping the product fixed so the stack is the only variable. The point is to learn the differences properly rather than collect framework names.

---

## What works

- **Look up a customer by phone.** Search fires from the third character typed, so staff aren't waiting on a full number.
- **Loyalty card view.** Ten slots, filled from the customer's running stamp total. Position is derived with a modulo, so a customer on their 23rd stamp shows 3 filled slots on their third card rather than overflowing.
- **Tap to stamp.** Only the next available slot is tappable, which stops accidental double-stamping. Stamps stay pending until confirmed, so a mistake can be cancelled before it hits the database.
- **Add a customer.** If a phone lookup finds nothing, the add form appears inline. No separate registration flow.

## Stack

React 18, TypeScript, Vite, TanStack Query v5, Tailwind CSS, Superagent on the client. Express and Knex over SQLite on the server.

SQLite is deliberate for now. Single salon, single file, no server to manage. It moves to Postgres when multi-site support lands.

## API

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/customers?phone=` | Look up one customer by phone |
| `POST` | `/api/v1/customers` | Add a customer |
| `PATCH` | `/api/v1/customers/:id/stamp` | Add `count` stamps to a customer |

Search uses a query parameter rather than a route parameter, because a phone number is a search term rather than a resource identifier.

### Schema

One table, `customers`: `id`, `name`, `phone`, `email` (nullable), `total_stamps` (defaults to 0).

Storing a running total rather than a row per stamp keeps the read path to a single query. The trade-off is that there's no stamp history, so I can't answer "when did they last visit". That becomes a separate `visits` table when it matters.

## Running it

```bash
npm install
npm run knex migrate:latest
npm run knex seed:run
npm run dev
```

Client on Vite's dev server, API on Express, both started together. No environment variables needed for local development.

## Known gaps

Being explicit, because these are the next pieces of work rather than things I've overlooked.

- **No authentication.** Anyone who can reach the app can look up any phone number and see that customer's name and stamp count. Fine on a salon iPad behind the counter, not fine on the open internet. This is the blocker before any deployment.
- **No phone normalisation.** `021 111 1111`, `0211111111` and `+64211111111` are three different customers as far as the database is concerned. Normalising on write is the next fix, and it matters because the eventual CRM import will bring inconsistent formats.
- **No tests.** Vitest and React Testing Library are installed and unused. The stamp position logic and the phone lookup are where I'll start.
- **Single establishment.** No concept of which salon a stamp came from.
- **No reward redemption.** The card fills up and then keeps counting. Redeeming and resetting isn't built.

## Roadmap

1. Phone normalisation and tests over the stamp logic
2. Staff authentication
3. Reward redemption
4. Import from the salon CRM, so the customer list arrives populated rather than hand-entered
5. Multi-establishment support, and the move to Postgres that requires

Then the React Native rebuild.

---

Built from a Dev Academy Aotearoa project template. All application code is mine.