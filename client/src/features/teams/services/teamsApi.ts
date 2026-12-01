import { baseApi } from "@/store/services/baseApi";
import type { Team } from "../types/team.types";
import type { ApiResponse } from "@/types";

const teamsApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
    getTeams: query<Team[], void>({
      query: () => "teams",
      providesTags: ["Teams"],
      transformResponse: (response: ApiResponse<Team[]>) => response.data,
    }),
  }),
});

export const { useGetTeamsQuery } = teamsApi;
