# API Reference

## Basics

The API is an Express JSON service. The default local origin is `http://localhost:3001`; override the server port with `PORT`. Routes are mounted directly at the origin, without an `/api` prefix.

The server installs JSON and URL-encoded body parsers and allows CORS using Express defaults. The client may send a Cognito access token in the `Authorization` header, but the API does not validate tokens or enforce authentication/authorization.

Successful collection and resource reads generally use:

```json
{
  "success": true,
  "data": {}
}
```

Errors are not globally normalized. Controller errors generally return `{ "message": "..." }`; malformed search queries and invalid task, project, or user IDs return HTTP 400, an unknown Cognito user returns HTTP 404, and caught database errors return HTTP 500. Unmatched routes use Express's default 404 response.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/projects` | List projects |
| `POST` | `/projects` | Create a project |
| `GET` | `/users` | List users |
| `GET` | `/users/cognitoId/{cognitoId}` | Find an application user by Cognito subject |
| `POST` | `/users` | Create an application user |
| `GET` | `/teams` | List teams with product owner and project manager summaries |
| `GET` | `/tasks/project/{projectId}` | List tasks for a project, including author, assignee, comments, and attachments |
| `GET` | `/tasks/user/{userId}` | List tasks authored by or assigned to a user |
| `POST` | `/tasks` | Create a task |
| `PATCH` | `/tasks/{id}/status` | Update a task's status |
| `GET` | `/search?query={term}` | Search task, project, and user records |

### `GET /projects`

Returns `200` with `{ success: true, data: Project[] }`. Each project includes `id`, `name`, `description`, `startDate`, and `endDate`.

### `POST /projects`

Request body fields read by the controller:

```json
{
  "name": "Website refresh",
  "description": "Optional project description",
  "startDate": "2026-01-15T00:00:00.000Z",
  "endDate": "2026-04-30T00:00:00.000Z"
}
```

`name` is required by the database. `description`, `startDate`, and `endDate` are optional in the database model. Success returns `201` and `{ success: true, data: Project }`.

### `GET /users`

Returns `200` with `{ success: true, data: User[] }`. The response contains full user model fields: `id`, `cognitoId`, `username`, `profilePictureUrl`, and `teamId`.

### `GET /users/cognitoId/{cognitoId}`

Returns the user matching the path value as `{ success: true, data: User }`. If no matching record exists, returns `404` with `{ "message": "User not found" }`.

### `POST /users`

Request body fields:

```json
{
  "username": "alex",
  "cognitoId": "cognito-subject",
  "profilePictureUrl": "i1.jpg",
  "teamId": 1
}
```

The controller defaults `profilePictureUrl` to `"i1.jpg"` and `teamId` to `1` when omitted. `username` and `cognitoId` are required and unique in the database. Success returns `201` with `{ success: true, data: User, message: "User Created Successfully" }`.

### `GET /teams`

Returns `200` with `{ success: true, data: Team[] }`. In addition to team fields, each result includes `teamProductOwner` and `teamProjectManager`, each either `null` or an object containing `username` and `profilePictureUrl`.

### `GET /tasks/project/{projectId}`

`projectId` must parse as a positive integer or the route returns `400` with `{ "message": "Invalid project ID" }`. Success returns `200` with `{ success: true, data: Task[] }`, including author and assignee user records, comments, and attachments.

### `GET /tasks/user/{userId}`

`userId` must parse as a positive integer or the route returns `400` with `{ "message": "Invalid user ID" }`. Success returns tasks where the user is either author or assignee, with author and assignee relations included.

### `POST /tasks`

Request body fields:

```json
{
  "title": "Implement project overview",
  "description": "Optional description",
  "status": "To Do",
  "priority": "High",
  "tags": "frontend",
  "startDate": "2026-02-01T00:00:00.000Z",
  "dueDate": "2026-02-15T00:00:00.000Z",
  "points": 3,
  "projectId": 1,
  "authorUserId": 1,
  "assignedUserId": 2
}
```

Required database fields are `title`, `status`, `priority`, `projectId`, and `authorUserId`. Other listed fields are optional, except clients may provide `assignedUserId` only for an existing user. The server does not validate status/priority values or request shape before passing values to Prisma. Success returns `201` with `{ success: true, data: Task }`.

### `PATCH /tasks/{id}/status`

The `id` path value must parse as a positive integer or the route returns `400` with `{ "message": "Invalid task ID" }`.

Request body:

```json
{
  "status": "Work In Progress"
}
```

Success returns `200` with `{ success: true, data: Task }`. Status values are not validated by the server.

### `GET /search?query={term}`

`query` must be a non-empty string after trimming; otherwise the endpoint returns `400` with `{ "message": "A valid search query is required." }`.

Search is case-insensitive and matches task title/description, project name/description, and user username. Each category is limited to 10 records. The response is `{ success: true, data: { tasks, projects, users } }`; users are returned with only `id`, `username`, and `profilePictureUrl`.

## Error behavior and limitations

- Database failures caught by controllers return `500` and a message prefixed with the operation (for example, `Error retrieving projects: ...`).
- Most POST bodies are not validated before Prisma calls. Invalid values, missing fields, and foreign-key errors may therefore surface as HTTP 500 rather than 400.
- The server includes raw underlying error messages in caught responses. Avoid exposing this current behavior directly to untrusted production clients without reviewing the error handling.
- There is no pagination, API version prefix, OpenAPI definition, dedicated health endpoint, rate limiting, or API-level authentication in the current implementation.
