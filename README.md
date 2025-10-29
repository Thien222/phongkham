Eye Clinic Management (MERN + Electron)

Getting started

1) Install Node.js LTS and MongoDB Community (or Docker Mongo). 
2) At the repository root, run:

```bash
npm install
npm run server
```

This repository is structured as npm workspaces under `apps/`.

- `apps/server`: Node/Express API (TypeScript)
- `apps/client`: React app (to be scaffolded next)
- `apps/desktop`: Electron wrapper (later)

Environment variables

Create a `.env` file in `apps/server/` with:

```
PORT=4000
DATABASE_URL=file:./dev.db
MONGO_URI=mongodb://127.0.0.1:2707/eye_clinic  # optional legacy
```

SQLite (bundled) with Prisma

- DB file lives at `apps/server/prisma/dev.db` (by default via `DATABASE_URL`).
- Generate client and create the DB: `npm --workspace apps/server run prisma:generate` then `npm --workspace apps/server run db:migrate`.
- Backup manually: `npm --workspace apps/server run backup` (creates timestamped copies in `apps/server/backups/`).


