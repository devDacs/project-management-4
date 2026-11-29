export const ROUTES = {
  HOME: "/",

  DASHBOARD: "/dashboard",
  TIMELINE: "/timeline",
  SEARCH: "/search",
  SETTINGS: "/settings",
  USERS: "/users",
  TEAMS: "/teams",

  PROJECTS: "/projects",
  projectDetails: (id: number) => `/projects/${id}`,

  PRIORITY_URGENT: "/priority/urgent",
  PRIORITY_HIGH: "/priority/high",
  PRIORITY_MEDIUM: "/priority/medium",
  PRIORITY_LOW: "/priority/low",
  PRIORITY_BACKLOG: "/priority/backlog",
} as const;
