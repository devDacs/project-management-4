import type { Project } from "@/features/projects";
import type { Task } from "@/features/tasks";
import type { User } from "@/features/users";

export interface SearchResults {
  tasks: Task[];
  projects: Project[];
  users: User[];
}
