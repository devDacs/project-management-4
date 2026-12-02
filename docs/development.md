# Development

## Prerequisites

- Node.js 20.9 or newer and npm.
- PostgreSQL for API operations.
- AWS Cognito configuration for the client authentication flow.

There is no root package manifest; `client/` and `server/` have separate `package-lock.json` files and must be installed separately.

## Local setup

From the repository root:

```bash
cd client && npm ci
cd ../server && npm ci
```

Create local environment files by copying the examples:

```bash
cp server/.env.example server/.env
```

Use `client/.env.example` as a reference when configuring `client/.env.local` with the API URL, image host, and Cognito pool identifiers. **The repository currently tracks `client/.env.local`**, so do not put credentials in it or commit local configuration changes. `server/.env` is ignored and should contain local-only PostgreSQL configuration.

Create the PostgreSQL database, then from `server/` run:

```bash
npx prisma migrate deploy --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
```

To run a local migration while developing the schema, use `npx prisma migrate dev --config prisma7.config.ts`. Sample-data behavior and its current rerun limitation are documented in [Database](database.md#seed-data).

Run client and server in separate terminals:

```bash
cd server && npm run dev
```

```bash
cd client && npm run dev
```

By default the API uses port `3001` and Next.js uses `3000`. Configure the client's `NEXT_PUBLIC_API_BASE_URL` to the reachable API origin.
The tracked `client/.env.local` currently points to `http://localhost:8000`; change it to `http://localhost:3001` for the default server port, or set the server's `PORT=8000`.

## Environment configuration

### Client (`client/.env.local`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Yes for API calls | Origin/base URL for RTK Query requests, such as `http://localhost:3001`. |
| `NEXT_PUBLIC_IMAGE_BASE_URL` | Yes for Next config | Absolute image host URL. `next.config.mjs` parses it during startup/build and permits remote images over HTTPS for its hostname. |
| `NEXT_PUBLIC_COGNITO_USER_POOL_ID` | Required for Cognito auth | Cognito user pool ID used by Amplify. |
| `NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID` | Required for Cognito auth | Cognito app client ID used by Amplify. |

The Cognito values are read with empty-string fallbacks in the source, but empty values do not provide a working Cognito configuration. These variables are `NEXT_PUBLIC_*` and are exposed to client-side code; they must not contain secrets.

### Server (`server/.env`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by Prisma and the PostgreSQL adapter. |
| `PORT` | No | HTTP listen port; defaults to `3001`. |

The seed runner reads JSON fixtures from `server/prisma/seedData/`; it has no separate environment variable.

## Scripts and checks

| Package | Command | What it does |
| --- | --- | --- |
| `client` | `npm run dev` | Starts the Next.js development server. |
| `client` | `npm run build` | Builds the Next.js application. |
| `client` | `npm start` | Serves a previously built Next.js application. |
| `client` | `npm run lint` | Runs the manifest's `next lint` command. With the installed Next.js CLI, this currently fails because `lint` is interpreted as a project directory; no independent lint configuration command is provided. |
| `server` | `npm run dev` | Builds once, then runs TypeScript watch and `tsx watch` processes concurrently. |
| `server` | `npm run build` | Removes `dist/` and compiles server TypeScript into `dist/`. |
| `server` | `npm start` | Builds the server and starts `dist/index.js`. |
| `server` | `npm run seed` | Executes `prisma/seed.ts` with `tsx`; it does not clear existing rows. |

Both packages include Prettier dependencies/configuration, but neither declares a formatting script. The client has an ESLint config; the server has no lint script/configuration in its package manifest.

There are currently no test files, test scripts, or configured automated test runner. For changes, run the relevant available build/lint check and manually exercise the affected UI/API behavior.

## Code organization and conventions

- Keep client page routing in `client/src/app/`; put feature-specific UI, API definitions, and types under `client/src/features/<feature>/`.
- Shared browser UI components live under `client/src/components/`.
- The RTK Query base API is shared; feature API definitions inject their endpoints into it.
- Keep server route registration in `server/src/routes/` and request handling/database operations in `server/src/controllers/`.
- Prisma models and migrations are under `server/prisma/`. Commit schema changes with their generated migration; do not manually edit generated Prisma Client files.
- Both TypeScript configurations enable strict mode. The client uses the `@/*` alias for `client/src`.
- No branch naming or commit-message convention is established in the repository. Prefer small, descriptive branches and imperative commit subjects unless a project maintainer specifies another convention.

## Production workflow

Build and run the API:

```bash
cd server
npm run build
npm start
```

Build and run the client:

```bash
cd client
npm run build
npm start
```

The server's `ecosystem.config.cjs` is a PM2 configuration that runs `npm start` with `NODE_ENV=production`; PM2 must be installed in the deployment environment. The repository does not configure hosting, TLS termination, secrets management, database provisioning, or a release pipeline.
