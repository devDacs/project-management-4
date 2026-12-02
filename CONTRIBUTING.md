# Contributing

Thank you for considering a contribution. This repository does not currently define a formal branching strategy, commit-message convention, or pull request template. The recommendations below are practical defaults, not established team policy.

## Development setup

1. Install Node.js 20.9+ and npm, and make PostgreSQL available for backend work.
2. Install the two packages independently:

   ```bash
   cd client && npm ci
   cd ../server && npm ci
   ```

3. Copy and configure the package-specific environment examples:

   ```bash
   cp server/.env.example server/.env
   ```

   Use `client/.env.example` as a reference for `client/.env.local`. That file is currently tracked by Git, so do not add credentials or commit local configuration changes.

4. Create a local PostgreSQL database and apply migrations from `server/`:

   ```bash
   npx prisma migrate deploy --config prisma7.config.ts
   npx prisma generate --config prisma7.config.ts
   ```

5. Start `npm run dev` in each package's directory. The client uses port 3000 by default; the API uses 3001.

Full environment details and commands are in [Development](docs/development.md).

## Branches and commits

No branch or commit convention is configured. Recommended:

- Create a focused branch from the current shared development branch.
- Use a descriptive branch name such as `fix/task-status-update`.
- Keep commits small and use imperative subjects (for example, `Document API routes`).

Confirm the target base branch and any team-specific naming rules with maintainers if they are important to the contribution.

## Code quality and tests

- Follow the existing TypeScript and component/service organization.
- Use the existing Prettier configuration where formatting is needed.
- The client declares `npm run lint`, but it currently fails because the installed Next.js CLI treats `lint` as a project directory.
- Run `npm run build` in the package(s) affected by your change.
- No automated test suites or test scripts are currently configured. Include clear manual verification steps in your pull request when automated coverage is unavailable.
- Avoid committing `.env` files, generated Prisma Client code, build output, or dependencies.

## Pull requests

Recommended pull request contents:

- A concise summary of the change and its motivation.
- Linked issue or task, if one exists.
- Screenshots or recordings for visible UI changes.
- Database migration details for schema changes.
- Commands and manual/automated checks run, including known failures or limitations.
- Documentation updates when setup, behavior, API, or data structures change.

Keep a pull request focused and reviewable. Do not include unrelated formatting or generated files.

## Review expectations

No repository-specific review policy is documented. Contributors should expect reviewers to check correctness, scope, maintainability, security implications, and whether documentation and validation match the change. Address review feedback or explain clearly why a suggestion is not applicable.
