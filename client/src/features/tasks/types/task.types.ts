import type { User } from "@/features/users";

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  tags: string | null;
  startDate: string | null;
  dueDate: string | null;
  points: number | null;
  projectId: number;
  authorUserId: number;
  assignedUserId: number | null;
}

export interface TaskWithOptionalRelations extends Task {
  author?: User | null;
  assignee?: User | null;
  comments?: TaskComment[];
  attachments?: Attachment[];
}

export interface ProjectTask extends TaskWithOptionalRelations {
  author: User;
  assignee: User | null;
  comments: TaskComment[];
  attachments: Attachment[];
}

export enum TaskStatus {
  ToDo = "To Do",
  WorkInProgress = "Work In Progress",
  UnderReview = "Under Review",
  Completed = "Completed",
}

export enum TaskPriority {
  Urgent = "Urgent",
  High = "High",
  Medium = "Medium",
  Low = "Low",
  Backlog = "Backlog",
}

export interface Attachment {
  id: number;
  fileURL: string;
  fileName: string | null;
  taskId: number;
  uploadedById: number;
}

export interface TaskComment {
  id: number;
  text: string;
  taskId: number;
  userId: number;
}

export interface UserTask extends TaskWithOptionalRelations {
  author: User;
  assignee: User | null;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  tags?: string;
  startDate?: string;
  dueDate?: string;
  points?: number;
  projectId: number;
  authorUserId: number;
  assignedUserId?: number;
}
