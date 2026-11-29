import { baseApi } from "@/store/services/baseApi";
import type { Team } from "../types/team.types";

const teamsApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
    getTeams: query<Team[], void>({
      query: () => "teams",
      providesTags: ["Teams"],
      transformResponse: ({ data }) => data,
    }),
  }),
});

export const { useGetTeamsQuery } = teamsApi;
