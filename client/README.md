# Client

The browser application is a Next.js App Router project. The primary repository setup, architecture, and contribution guides are in the [root README](../README.md) and [development guide](../docs/development.md).

## Local development

From this directory:

```bash
npm ci
npm run dev
```

Use `.env.example` as a reference to configure `.env.local` with the API URL, HTTPS image host, and Cognito pool identifiers before starting the application. **The repository currently tracks `.env.local`**, so do not put credentials in it or commit local configuration changes. By default, Next.js serves the client at `http://localhost:3000`; the Express API defaults to `http://localhost:3001`.

Available package scripts:

```bash
npm run dev
npm run build
npm start
npm run lint
```

The lint script is defined as `next lint`, but currently fails because the installed Next.js CLI interprets `lint` as a project directory. API and data model details are documented in [API reference](../docs/api.md) and [Database](../docs/database.md).
