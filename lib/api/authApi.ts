import { api } from './baseApi';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignUpRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: {
    id: string;
    email: string;
    username: string;
  };
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
}

export interface LogoutRequest {
  refresh: string;
}

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/token/',
        method: 'POST',
        data: credentials,
      }),
      invalidatesTags: ['Auth'],
    }),
    signUp: builder.mutation<AuthResponse, SignUpRequest>({
      query: (userData) => ({
        url: '/users/',
        method: 'POST',
        data: {
          username: userData.username,
          email: userData.email,
          password: userData.password,
        },
      }),
      invalidatesTags: ['Auth'],
    }),
    logout: builder.mutation<void, LogoutRequest>({
      query: (body) => ({
        url: '/token/blacklist/',
        method: 'POST',
        data: body,
      }),
      invalidatesTags: ['Auth', 'User'],
    }),
    getCurrentUser: builder.query<AuthResponse['user'], void>({
      query: () => ({
        url: '/users/me/',
        method: 'GET',
      }),
      providesTags: ['User'],
    }),
    refreshToken: builder.mutation<RefreshTokenResponse, RefreshTokenRequest>({
      query: (data) => ({
        url: '/token/refresh/',
        method: 'POST',
        data: data,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useSignUpMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
  useRefreshTokenMutation,
} = authApi;
