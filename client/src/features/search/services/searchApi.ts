import { baseApi } from "@/store/services/baseApi";
import type { SearchResults } from "../types/search.types";

const searchApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
    search: query<SearchResults, { searchTerm: string }>({
      query: ({ searchTerm }) => `search?query=${searchTerm}`,
      transformResponse: ({ data }) => data,
    }),
  }),
});

export const { useSearchQuery } = searchApi;
