import { TaskStatus, TaskPriority } from "../types/task.types";

export const TASK_STATUS_COLORS: Record<TaskStatus, string> = {
  [TaskStatus.ToDo]: "bg-blue-200 text-blue-700",
  [TaskStatus.WorkInProgress]: "bg-green-200 text-green-700",
  [TaskStatus.UnderReview]: "bg-orange-200 text-orange-700",
  [TaskStatus.Completed]: "bg-gray-200 text-gray-700",
};

export const TASK_PRIORITY_COLORS: Record<TaskPriority, string> = {
  [TaskPriority.Urgent]: "bg-red-200 text-red-700",
  [TaskPriority.High]: "bg-yellow-200 text-yellow-700",
  [TaskPriority.Medium]: "bg-green-200 text-green-700",
  [TaskPriority.Low]: "bg-blue-200 text-blue-700",
  [TaskPriority.Backlog]: "bg-gray-200 text-gray-700",
};
