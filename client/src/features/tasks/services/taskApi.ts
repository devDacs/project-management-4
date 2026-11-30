import { baseApi } from "@/store/services/baseApi";
import type { ProjectTask } from "../types/task.types";

const taskApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
    getTasksByProjectId: query<ProjectTask[], { id: number }>({
      query: ({ id }) => `tasks/project/${id}`,
      providesTags: (result) =>
        result
          ? result.map(({ id }) => ({ type: "Tasks" as const, id }))
          : ["Tasks"],

      transformResponse: ({ data }) => data,
    }),
  }),
});

export const { useGetTasksByProjectIdQuery } = taskApi;
