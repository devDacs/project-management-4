import { baseApi } from "@/store/services/baseApi";
import type { ProjectTask, UserTask } from "../types/task.types";

const taskApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
    getTasksByProjectId: query<ProjectTask[], { projectId: number }>({
      query: ({ projectId }) => `tasks/project/${projectId}`,
      providesTags: (result) =>
        result
          ? result.map(({ id }) => ({ type: "Tasks" as const, id }))
          : ["Tasks"],

      transformResponse: ({ data }) => data,
    }),
    getTasksByUserId: query<UserTask[], { id: number }>({
      query: ({ id }) => `tasks/user/${id}`,
      providesTags: (result, _, { id: userId }) =>
        result
          ? result.map(({ id }) => ({ type: "Tasks" as const, id }))
          : [{ type: "Tasks" as const, id: userId }],
      transformResponse: ({ data }) => data,
    }),
  }),
});

export const { useGetTasksByProjectIdQuery, useGetTasksByUserIdQuery } =
  taskApi;
