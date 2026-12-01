import { baseApi } from "@/store/services/baseApi";
import type { CreateProjectRequest, Project } from "../types/project.types";
import type { ApiResponse } from "@/types";

const projectApi = baseApi.injectEndpoints({
  endpoints: ({ query, mutation }) => ({
    getProjects: query<Project[], void>({
      query: () => "projects",
      providesTags: ["Projects"],
      transformResponse: (response: ApiResponse<Project[]>) => response.data,
    }),
    createProject: mutation<Project, CreateProjectRequest>({
      query: (project) => ({
        url: "projects",
        method: "POST",
        body: project,
      }),
      invalidatesTags: ["Projects"],
    }),
  }),
});

export const { useGetProjectsQuery, useCreateProjectMutation } = projectApi;
