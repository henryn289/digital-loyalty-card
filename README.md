# Digital Loyalty Card

A digital replacement for the paper stamp card, built for a real business rather than as a course exercise.

I co-own two nail salons in Auckland. We hand out physical loyalty cards, customers lose them, and we have no idea who our regulars are. This is the fix: staff look a customer up by phone number, tap to add stamps, and the card lives in the database instead of a wallet.

This is the first of three planned implementations. Once the MVP is complete I'm rebuilding the same product in React Native, then Next.js, keeping the product fixed so the stack is the only variable. The point is to learn the differences properly rather than collect framework names.

## Status

Early, and actively being built. Not deployed, no authentication, no tests. Full documentation lands once the MVP is finished; until then the code is the honest description of what exists.

## Stack

React 18, TypeScript, Vite, TanStack Query v5, Superagent on the client. Express and Knex over SQLite on the server.

SQLite is deliberate for now. Single salon, single file, no server to manage. It moves to Postgres when multi-site support lands.

## Running it

```bash
npm install
npm run knex migrate:latest
npm run knex seed:run
npm run dev
```

Client on Vite's dev server, API on Express, both started together. No environment variables needed for local development.

---

Built from a Dev Academy Aotearoa project template. All application code is mine.
