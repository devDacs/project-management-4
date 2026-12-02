# Architecture

## System overview

The repository is a small web application split into two independently managed Node.js packages:

1. The Next.js App Router client renders the dashboard and feature pages.
2. The Express API exposes JSON endpoints and delegates persistence to Prisma.
3. PostgreSQL stores application entities.
4. AWS Cognito is used by the browser through Amplify Authenticator for sign-in and sign-up.

```mermaid
flowchart LR
  subgraph Client["client/ — Next.js"]
    Pages["App Router pages"]
    Features["Feature components and RTK Query endpoints"]
    State["Redux store + persisted UI state"]
    Auth["Amplify Authenticator"]
    Pages --> Features
    Features --> State
  end
  Cognito["AWS Cognito"] <--> Auth
  Features -->|"HTTP JSON; access token added if available"| Routes["server/ — Express routes"]
  Routes --> Controllers["Controllers"]
  Controllers --> Prisma["Prisma Client / PostgreSQL adapter"]
  Prisma --> DB[("PostgreSQL")]
```

## Client

- `client/src/app/` defines the root redirect, dashboard shell, and pages for dashboard, projects, priorities, timeline, search, settings, teams, and users.
- `client/src/features/` contains feature UI, types, and RTK Query endpoint definitions. `client/src/store/services/baseApi.ts` defines the shared base URL and request headers.
- `client/src/store/` configures Redux Toolkit and RTK Query. Redux Persist saves only the `global` slice in browser local storage; it does not persist API cache or authentication credentials.
- `client/src/providers/` composes the Redux, Amplify Authenticator, and local theme providers.
- `client/public/` contains bundled static images and icons.

The base API query reads `NEXT_PUBLIC_API_BASE_URL`. Before a request, it calls Amplify `fetchAuthSession()` and attaches an `Authorization: Bearer ...` header when an access token is present.

## API server

`server/src/index.ts` loads dotenv configuration, creates the Express application, installs JSON and URL-encoded body parsing, Helmet, Morgan, and CORS middleware, mounts the route modules, and listens on `0.0.0.0`. `PORT` controls the port, with `3001` as the fallback.

Routes delegate to controllers, and controllers call the singleton Prisma client from `server/src/lib/prisma.ts`. The client uses Prisma's PostgreSQL adapter with `DATABASE_URL`.

| Component | Responsibility |
| --- | --- |
| `src/index.ts` | Middleware setup, route mounting, and server startup |
| `src/routes/` | HTTP method/path to controller mapping |
| `src/controllers/` | Request parsing, Prisma queries, and JSON responses |
| `src/lib/prisma.ts` | PostgreSQL adapter and Prisma Client construction |

## Request and identity flow

The client authentication UI is backed by Cognito. API requests may carry a Cognito access token, but the Express server has no authentication or authorization middleware and does not validate that token. Therefore, the current server endpoints are not protected by Cognito at the API boundary.

The `getAuthUser` client query reads the Cognito identity and then requests `/users/cognitoId/:cognitoId` for the application profile. These are separate records: no client-side API mutation automatically creates the `User` record after Cognito registration. The server's `POST /users` endpoint can create such a record, but there is no server-side identity provisioning integration in this repository.

## External services and integrations

| Integration | Use in this repository |
| --- | --- |
| AWS Cognito | Client sign-in/sign-up and access-token retrieval through Amplify |
| PostgreSQL | Persistent application data |
| Image origin | Client builds image URLs from `NEXT_PUBLIC_IMAGE_BASE_URL`; the Next.js config permits HTTPS remote image hosts. No upload/storage integration is implemented here. |

## Operational boundaries and observations

- There is no API health-check endpoint, request validation middleware, centralized error handler, or API authentication middleware.
- CORS is enabled with the Express default configuration; no origin allowlist is configured in the source.
- The frontend and backend are built and run independently. No root workspace, Docker configuration, CI workflow, or deployment automation is tracked.
- There are no automated test suites or test scripts in the package manifests.
- The API exposes database-backed endpoints, but not every modeled entity has an API route. Comments and attachments are currently read through task relations rather than managed by dedicated endpoints.
