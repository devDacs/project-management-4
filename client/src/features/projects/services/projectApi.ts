import { baseApi } from "@/store/services/baseApi";
import type { Project } from "..";

const projectApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
    getProjects: query<Project[], void>({
      query: () => "projects",
      providesTags: ["Projects"],
      transformResponse: ({ data }) => data,
    }),
  }),
});

export const { useGetProjectsQuery } = projectApi;
