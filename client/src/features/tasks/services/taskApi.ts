import { baseApi } from "@/store/services/baseApi";
import type { ProjectTask, UserTask } from "../types/task.types";
import type { ApiResponse } from "@/types";

const taskApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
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
  }),
});

export const { useGetTasksByProjectIdQuery, useGetTasksByUserIdQuery } =
  taskApi;
