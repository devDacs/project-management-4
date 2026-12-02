import { baseApi } from "@/store/services/baseApi";
import type { User } from "../types/user.types";
import type { ApiResponse } from "@/types";
import { fetchAuthSession, getCurrentUser } from "aws-amplify/auth";

const userApi = baseApi.injectEndpoints({
  endpoints: ({ query }) => ({
    getUsers: query<User[], void>({
      query: () => "users",
      providesTags: ["Users"],
      transformResponse: (response: ApiResponse<User[]>) => response.data,
    }),
    getAuthUser: query({
      queryFn: async (_, __, ___, baseQuery) => {
        try {
          const user = await getCurrentUser();
          const session = await fetchAuthSession();

          if (!session) {
            throw new Error("No session found");
          }

          const { userSub } = session;

          const userDetailsResponse = await baseQuery(
            `users/cognitoId/${userSub}`,
          );

          if (userDetailsResponse.error) {
            return { error: userDetailsResponse.error };
          }

          const userDetails = (
            userDetailsResponse.data as ApiResponse<User | null>
          ).data;

          return { data: { user, userSub, userDetails } };
        } catch (error: any) {
          return { error: error.message || "Could not fetch user data" };
        }
      },
    }),
  }),
});

export const { useGetUsersQuery, useGetAuthUserQuery } = userApi;
