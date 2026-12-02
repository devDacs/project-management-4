import { baseApi } from "@/store/services/baseApi";
import type { User } from "../types/user.types";
import type { ApiResponse } from "@/types";

const userApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
    getUsers: query<User[], void>({
      query: () => "users",
      providesTags: ["Users"],
      transformResponse: (response: ApiResponse<User[]>) => response.data,
    }),
  }),
});

export const { useGetUsersQuery } = userApi;
