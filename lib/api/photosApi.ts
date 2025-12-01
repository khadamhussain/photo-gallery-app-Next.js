import { api } from './baseApi';

export interface Photo {
  id: string;
  title: string;
  description: string;
  image: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePhotoRequest {
  title: string;
  description: string;
  image: File;
}

export interface UpdatePhotoRequest {
  id: string;
  title?: string;
  description?: string;
}

export const photosApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getPhotos: builder.query<Photo[], void>({
      query: () => ({
        url: '/photos/',
        method: 'GET',
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Photos' as const, id })),
              { type: 'Photos', id: 'LIST' },
            ]
          : [{ type: 'Photos', id: 'LIST' }],
    }),
    getPhotoById: builder.query<Photo, string>({
      query: (id) => ({
        url: `/photos/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Photos', id }],
    }),
    createPhoto: builder.mutation<Photo, CreatePhotoRequest>({
      query: (photoData) => {
        const formData = new FormData();
        formData.append('title', photoData.title);
        formData.append('description', photoData.description);
        formData.append('image', photoData.image);
        return {
          url: '/photos/',
          method: 'POST',
          data: formData,
          // Do NOT set Content-Type header, let browser set it
        };
      },
      invalidatesTags: [{ type: 'Photos', id: 'LIST' }],
    }),
    updatePhoto: builder.mutation<Photo, UpdatePhotoRequest>({
      query: ({ id, ...patch }) => ({
        url: `/photos/${id}`,
        method: 'PATCH',
        data: patch,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Photos', id }],
    }),
    deletePhoto: builder.mutation<void, string>({
      query: (id) => ({
        url: `/photos/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [{ type: 'Photos', id }],
    }),
  }),
});

export const {
  useGetPhotosQuery,
  useGetPhotoByIdQuery,
  useCreatePhotoMutation,
  useUpdatePhotoMutation,
  useDeletePhotoMutation,
} = photosApi;
