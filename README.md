# Project Management

A project and task management web application with a Next.js client, an Express API, and a PostgreSQL database managed through Prisma.

## Overview

The application provides a dashboard for projects, tasks, teams, and users. The browser client renders project boards, task lists, priority views, timelines, search, and settings. The API reads and writes application records through Prisma. AWS Cognito is configured in the client for sign-in and sign-up.

This repository contains two independently installed packages:

- `client/` — Next.js 16, React, TypeScript, Redux Toolkit Query, and Tailwind CSS.
- `server/` — Express 5, TypeScript, Prisma 7, and PostgreSQL.

## Features

- Project listing, creation, and project detail views.
- Task creation, project/user task lists, and task status updates.
- Dashboard, priority, timeline, team, user, search, and settings views.
- Cognito sign-in/sign-up UI through Amplify Authenticator.
- Redux Toolkit Query for API requests and persisted global UI preferences.
- PostgreSQL relational storage for users, teams, projects, tasks, attachments, and comments.

The current API does not expose attachment upload or comment-management endpoints. Attachments and comments are represented in the database model and included in project task responses.

## Technology

| Area | Technologies |
| --- | --- |
| Web client | Next.js 16, React 18, TypeScript, Tailwind CSS |
| Client state/API | Redux Toolkit, RTK Query, Redux Persist |
| Authentication UI | AWS Amplify Authenticator and Cognito |
| API | Node.js, Express 5, TypeScript |
| Database | PostgreSQL, Prisma 7, `@prisma/adapter-pg` |
| Other UI libraries | MUI Data Grid, Recharts, `gantt-task-react`, React DnD, Lucide |

## Architecture

The client communicates with the Express API using RTK Query. The client adds a Cognito access token to API requests when an Amplify session provides one. The API currently does not verify that token or enforce authorization; see [Architecture](docs/architecture.md) for the verified request flow and boundaries.

```mermaid
flowchart LR
  Browser["Next.js client"] -->|"HTTP / JSON; optional Bearer token"| API["Express API"]
  Browser <-->|"Sign-in / sign-up"| Cognito["AWS Cognito"]
  API --> Prisma["Prisma Client + PostgreSQL adapter"]
  Prisma --> DB[("PostgreSQL")]
```

## Repository layout

```text
client/
  src/app/                 Next.js App Router pages and layouts
  src/components/          Shared layout and UI components
  src/features/            Feature-specific components, types, and API definitions
  src/providers/            Redux, authentication, and theme providers
  src/store/               Redux store, persistence, and RTK Query base API
  public/                  Static images and icons
server/
  src/index.ts             Express application entry point and middleware
  src/routes/              HTTP route registration
  src/controllers/         Request handlers and Prisma operations
  src/lib/                 Prisma client construction
  prisma/schema.prisma     Database models
  prisma/migrations/       Committed PostgreSQL migration history
  prisma/seed.ts           JSON-based seed runner
docs/                      Architecture, database, API, and development guides
```

## Requirements

- Node.js 20.9 or newer and npm.
- PostgreSQL accessible to the server.
- AWS Cognito user pool and app client if using the client authentication UI.
- An image host URL if rendering remote images. The Next.js image allowlist currently accepts HTTPS hosts only.

No root-level workspace package manager, Docker setup, or automated deployment workflow is configured. Install dependencies separately in `client/` and `server/`.

## Setup

### 1. Install dependencies

```bash
cd client
npm ci

cd ../server
npm ci
```

### 2. Configure environment variables

Use [`client/.env.example`](client/.env.example) as a reference when configuring `client/.env.local`, and create `server/.env` from [`server/.env.example`](server/.env.example). Important: `client/.env.local` is currently tracked by Git, so do not put credentials in it or commit local configuration changes. The server environment file is ignored.

The client needs the API URL, a valid image base URL, and Cognito identifiers. The server needs a PostgreSQL `DATABASE_URL`; `PORT` is optional and defaults to `3001`.
The currently tracked `client/.env.local` configures the API at `http://localhost:8000`, which differs from the server's default port. For a default local setup, set `NEXT_PUBLIC_API_BASE_URL` to `http://localhost:3001` or configure the server to use port `8000`.

See [Development](docs/development.md#environment-configuration) for variable descriptions and local setup notes.

### 3. Create and initialize the database

Create an empty PostgreSQL database, then from `server/` apply the committed migrations and generate Prisma Client:

```bash
npx prisma migrate deploy --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
```

For local schema development, use `npx prisma migrate dev --config prisma7.config.ts` instead of `migrate deploy`.

Optional sample data can be loaded with:

```bash
npm run seed
```

**Seed warning:** `deleteAllData()` in `server/prisma/seed.ts` is currently empty. The seed runner does not clean existing records and should only be attempted against a fresh database; repeated runs may fail on duplicate records or keys. Review [Database](docs/database.md#seed-data) before using it.

### 4. Start the applications

In separate terminals:

```bash
cd server
npm run dev
```

```bash
cd client
npm run dev
```

The API listens on `http://localhost:3001` by default. Next.js uses `http://localhost:3000` by default. Make sure `NEXT_PUBLIC_API_BASE_URL` points to the API origin, for example `http://localhost:3001`.

## API

The API base URL is the Express server origin; endpoints are mounted at `/projects`, `/users`, `/teams`, `/tasks`, and `/search`. See the complete [API reference](docs/api.md) for routes, body shapes, response formats, and current error behavior.

## Production

Build and run the API from `server/`:

```bash
npm run build
npm start
```

`npm start` rebuilds the TypeScript server and launches `dist/index.js`. Build and run the client from `client/`:

```bash
npm run build
npm start
```

The server includes a PM2 ecosystem file at `server/ecosystem.config.cjs`, which runs the server's `npm start` script with `NODE_ENV=production`. PM2 itself is not a project dependency. No deployment platform, reverse proxy, database provisioning, or CI deployment configuration is included.

## Testing and quality checks

There are no test files or test scripts in either package at present. The client declares `npm run lint`, but that command currently fails with the installed Next.js CLI; the server declares `npm run build` for TypeScript compilation. See [Development](docs/development.md#scripts-and-checks) for available scripts and limitations.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Next.js fails while loading configuration | Ensure `client/.env.local` contains a syntactically valid absolute `NEXT_PUBLIC_IMAGE_BASE_URL`; `next.config.mjs` parses it during configuration. |
| Client requests fail to reach the API | Check `NEXT_PUBLIC_API_BASE_URL`, that the server is listening on its configured `PORT`, and that the browser can reach that origin. |
| Prisma cannot connect or generate a client | Check `server/.env` and `DATABASE_URL`, confirm PostgreSQL is reachable, and run Prisma commands from `server/` with `--config prisma7.config.ts`. |
| Cognito sign-in does not initialize | Confirm the Cognito user pool ID and app client ID are for the same pool and are configured in the client environment. |
| An authenticated user has no application profile | Cognito identity and the `User` database record are separate. The current client does not automatically provision a corresponding API user record. |
| Seeding fails on an existing database | The current seed runner does not delete old rows. Use a fresh database or inspect the seed code and data before proceeding. |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local workflow and pull request guidance. Current repository scripts and the absence of an established branch or commit convention are described there.

## License

No license file is present in this repository. No license terms are specified here.
