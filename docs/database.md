# Database

## Technology and configuration

The server uses PostgreSQL through Prisma 7 and `@prisma/adapter-pg`. The schema is `server/prisma/schema.prisma`; the database URL is read from `DATABASE_URL` by `server/prisma7.config.ts` and the Prisma adapter.

One initial PostgreSQL migration is committed under `server/prisma/migrations/`. Apply committed migrations from `server/` with:

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

For local schema iteration, use `npx prisma migrate dev --config prisma7.config.ts`. Generate the TypeScript client with:

```bash
npx prisma generate --config prisma7.config.ts
```

Generated client files are written to `server/src/generated/prisma/` and are ignored by Git.

## Entities

| Model | Important fields | Relationships |
| --- | --- | --- |
| `User` | `id`, unique `cognitoId`, unique `username`, optional `profilePictureUrl`, optional `teamId` | Belongs to an optional team; authors and may be assigned tasks; uploads attachments; writes comments; may be product owner or project manager of teams. |
| `Team` | `id`, `teamName`, optional `productOwnerUserId`, optional `projectManagerUserId` | Has users through `User.teamId`; has optional product-owner and project-manager user relations. |
| `Project` | `id`, `name`, optional `description`, `startDate`, `endDate` | Has many tasks. |
| `Task` | `id`, `title`, `status`, `priority`, optional description/tags/dates/points, required `projectId` and `authorUserId`, optional `assignedUserId` | Belongs to a project and author; optionally belongs to an assignee; has attachments and comments. |
| `Attachment` | `id`, `fileURL`, optional `fileName`, `taskId`, `uploadedById` | Belongs to a task and the uploading user. |
| `Comment` | `id`, `text`, `taskId`, `userId` | Belongs to a task and its authoring user. |

```mermaid
erDiagram
  TEAM o|--o{ USER : includes
  USER o|--o{ TEAM : "product owner"
  USER o|--o{ TEAM : "project manager"
  PROJECT ||--o{ TASK : contains
  USER ||--o{ TASK : authors
  USER o|--o{ TASK : assigned
  TASK ||--o{ ATTACHMENT : has
  USER ||--o{ ATTACHMENT : uploads
  TASK ||--o{ COMMENT : has
  USER ||--o{ COMMENT : writes
```

The task status, priority, and tags are stored as strings (`status`, `priority`, `tags`) rather than database enums or normalized relation tables. Date/time fields use PostgreSQL timestamps. IDs are auto-incrementing integers.

## Constraints and deletion behavior

- `User.cognitoId` and `User.username` have unique indexes.
- Required task foreign keys reference its project and author. The assignee is optional.
- Team membership and team role references are optional.
- The migration uses `SET NULL` when the referenced team or optional team role user, or task assignee, is deleted.
- The migration uses `RESTRICT` for project/task, task/attachment, task/comment, and required user/task/attachment/comment references.
- No extra database-level uniqueness or check constraints are defined for names, task statuses, priorities, dates, or points.

## Seed data

Sample JSON files are stored in `server/prisma/seedData/`. Run the seed runner from the server directory with:

```bash
npm run seed
```

The runner processes teams, projects, users, tasks, attachments, and comments in that order, then applies team role assignments. However, its `deleteAllData()` function is currently empty. It does not clear prior data, so do not treat it as a repeatable/reset-safe seed operation. Use only a fresh database unless the data and code have first been reviewed for the intended state.
