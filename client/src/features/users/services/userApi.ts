import { baseApi } from "@/store/services/baseApi";
import type { User } from "..";

const userApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
    getUsers: query<User[], void>({
      query: () => "users",
      providesTags: ["Users"],
      transformResponse: ({ data }) => data,
    }),
  }),
});

export const { useGetUsersQuery } = userApi;
