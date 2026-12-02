import { baseApi } from "@/store/services/baseApi";
import type {
  CreateTaskRequest,
  ProjectTask,
  Task,
  UserTask,
} from "../types/task.types";
import type { ApiResponse } from "@/types";

const taskApi = baseApi.injectEndpoints({
  endpoints: ({ query, mutation }) => ({
    getTasksByProjectId: query<ProjectTask[], { projectId: number }>({
      query: ({ projectId }) => `tasks/project/${projectId}`,
      providesTags: (result) =>
        result
          ? result.map(({ id }) => ({ type: "Tasks" as const, id }))
          : ["Tasks"],

      transformResponse: (response: ApiResponse<ProjectTask[]>) =>
        response.data,
    }),
    getTasksByUserId: query<UserTask[], { userId: number }>({
      query: ({ userId }) => `tasks/user/${userId}`,
      providesTags: (result, _, { userId }) =>
        result
          ? result.map(({ id }) => ({ type: "Tasks" as const, id }))
          : [{ type: "Tasks" as const, id: userId }],
      transformResponse: (response: ApiResponse<UserTask[]>) => response.data,
    }),
    createTask: mutation<Task, CreateTaskRequest>({
      query: (task) => ({
        url: "tasks",
        method: "POST",
        body: task,
      }),
      invalidatesTags: ["Tasks"],
    }),
    updateTaskStatusById: mutation<Task, { id: number; status: string }>({
      query: ({ id, status }) => ({
        url: `tasks/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: (_, __, { id }) => [{ type: "Tasks" as const, id }],
    }),
  }),
});

export const {
  useGetTasksByProjectIdQuery,
  useGetTasksByUserIdQuery,
  useCreateTaskMutation,
  useUpdateTaskStatusByIdMutation,
} = taskApi;
