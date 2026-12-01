import { baseApi } from "@/store/services/baseApi";
import type { SearchResults } from "../types/search.types";
import type { ApiResponse } from "@/types";

const searchApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
    search: query<SearchResults, { searchTerm: string }>({
      query: ({ searchTerm }) => `search?query=${searchTerm}`,
      transformResponse: (response: ApiResponse<SearchResults>) =>
        response.data,
    }),
  }),
});

export const { useSearchQuery } = searchApi;
