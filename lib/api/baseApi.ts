import { createApi } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import { apiClient } from '../apiClient';
import { AxiosError, AxiosRequestConfig } from 'axios';

interface CustomBaseQueryArgs {
  url: string;
  method: AxiosRequestConfig['method'];
  data?: AxiosRequestConfig['data'];
  params?: AxiosRequestConfig['params'];
}

const axiosBaseQuery =
  (): BaseQueryFn<CustomBaseQueryArgs, unknown, unknown> =>
  async ({ url, method, data, params }) => {
    try {
      let result;
      
      switch (method) {
        case 'GET':
          result = await apiClient.get(url, { params });
          break;
        case 'POST':
          result = await apiClient.post(url, data, { params });
          break;
        case 'PUT':
          result = await apiClient.put(url, data, { params });
          break;
        case 'PATCH':
          result = await apiClient.patch(url, data, { params });
          break;
        case 'DELETE':
          result = await apiClient.delete(url, { params });
          break;
        default:
          result = await apiClient.get(url, { params });
      }
      
      return { data: result };
    } catch (axiosError) {
      const err = axiosError as AxiosError;
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };

export const api = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Auth', 'User', 'Photos'],
  endpoints: () => ({}),
});
