"use client";

import React from "react";
import { useFormik } from 'formik';
import CircularProgress from '@mui/material/CircularProgress';
import * as Yup from 'yup';
import { Box, AppBar, Toolbar, Typography, Button, Container, IconButton } from "@mui/material";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { useGetCurrentUserQuery, useLogoutMutation } from "@/lib/api/authApi";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/apiClient";
import { useCreatePhotoMutation, useGetPhotosQuery, useDeletePhotoMutation } from '@/lib/api/photosApi';
import CloseIcon from '@mui/icons-material/Close';
import { BaseButton } from "@/components/base";
import {useEffect} from "react";
  const DashboardPage: React.FC = () => {
  const { data: user, isLoading: isUserLoading } = useGetCurrentUserQuery();
  const [deletePhoto] = useDeletePhotoMutation();
  const [logout] = useLogoutMutation();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const refresh = apiClient.getRefreshToken();
      if (refresh) {
        await logout({ refresh });
      } else {
        await logout({ refresh: '' });
      }
    } catch (e) {
      // ignore logout errors
    } finally {
      apiClient.clearTokens();
      router.push("/login");
    }
  };

  // Fetch images from API
  const { data: images = [], refetch } = useGetPhotosQuery();
  const { refetch: refetchUser } = useGetCurrentUserQuery();

  // Always fetch fresh data on mount (e.g., after login)
useEffect(() => {
    refetchUser();
  }, []);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const [createPhoto, { isLoading: isUploading }] = useCreatePhotoMutation();
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const formik = useFormik({
      initialValues: {
          images: [] as File[],
        },
        validationSchema: Yup.object({
            images: Yup.array()
            .min(1, 'Please select at least one image')
            .test('fileType', 'Only image files are allowed', (value) => {
                return (
                    !value ||
                    value.every((file: File) => file instanceof File && file.type.startsWith('image/'))
                );
        }),
    }),
    onSubmit: async (values, { resetForm }) => {
        if (values.images && values.images.length > 0) {
            try {
          for (const file of values.images) {
              await createPhoto({
                  title: file.name,
                  description: file.type,
                  image: file,
                }).unwrap();
          }
          resetForm();
          setPreviewUrl(null);
          refetch();
        } catch (e) {
          // handle error (optional)
        }
    }
},
  });

// Loading overlay for image upload
const LoadingOverlay = () => (
  <Box
    sx={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      bgcolor: 'rgba(255,255,255,0.6)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <CircularProgress size={64} color="primary" />
  </Box>
);
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const fileArray = Array.from(files);
      formik.setFieldValue('images', fileArray);
      // Show preview of the first image
      const firstFile = fileArray[0];
      if (firstFile) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewUrl(reader.result as string);
        };
        reader.readAsDataURL(firstFile);
      } else {
        setPreviewUrl(null);
      }
    } else {
      setPreviewUrl(null);
    }
  };

  if (isUserLoading) {
    return (
      <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5" }}>
      {isUploading && <LoadingOverlay />}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Dashboard
          </Typography>
          {user && (
            <Typography variant="body1" sx={{ mr: 2 }}>
              {user.username}
            </Typography>
          )}

          <BaseButton color="inherit" onClick={handleLogout}>
            Logout
          </BaseButton>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Photo Gallery
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, minHeight: 180, alignItems: 'center' }}>
          <input
            type="file"
            accept="image/*"
            multiple
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          {images.length === 0 ? (
            <form onSubmit={formik.handleSubmit} style={{ width: 200 }}>
              <Box
                sx={{
                  width: 200,
                  height: 150,
                  bgcolor: "grey.100",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 2,
                  cursor: 'pointer',
                  border: '2px dashed #aaa',
                  flexDirection: 'column',
                  color: 'grey.500',
                  '&:hover': { bgcolor: 'grey.200' },
                }}
                onClick={handleUploadClick}
              >
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }} />
                ) : (
                  <>
                    <IconButton color="primary" size="large">
                      <AddCircleOutlineIcon sx={{ fontSize: 48 }} />
                    </IconButton>
                    <Typography variant="body2" color="text.secondary">
                      Upload Image
                    </Typography>
                  </>
                )}
              </Box>
              {formik.errors.images && formik.touched.images && (
                <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                  {formik.errors.images as string}
                </Typography>
              )}
              <Button type="submit" variant="contained" color="primary" disabled={isUploading} sx={{ mt: 2 }}>
                {isUploading ? 'Uploading...' : 'Submit'}
              </Button>
            </form>
          ) : (
            <>
              {images.map((img, i) => (
                <Box
                  key={img.id || i}
                  sx={{
                    width: 200,
                    height: 150,
                    bgcolor: "grey.300",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 2,
                    overflow: 'hidden',
                    position: 'relative',
                    cursor: 'pointer',
                    '&:hover .delete-icon': { opacity: 1 },
                  }}
                >
                  {img.image ? (
                    <img
                      src={img.image}
                      alt={img.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <Typography variant="h6">No Image</Typography>
                  )}
                  <IconButton
                    className="delete-icon"
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                      bgcolor: 'rgba(255,255,255,0.8)',
                      opacity: 0,
                      transition: 'opacity 0.2s',
                      zIndex: 2,
                      '&:hover': { bgcolor: 'error.main', color: 'white' },
                    }}
                    onClick={async (e) => {
                      e.stopPropagation();
                      await deletePhoto(img.id);
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                  <Box sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    bgcolor: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    p: 1,
                    textAlign: 'center',
                  }}>
                    <Typography variant="body2">{img.title}</Typography>
                  </Box>
                </Box>
              ))}
              {/* Plus icon as last item */}
              <form onSubmit={formik.handleSubmit} style={{ width: 200 }}>
                <Box
                  sx={{
                    width: 200,
                    height: 150,
                    bgcolor: "grey.100",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 2,
                    cursor: 'pointer',
                    border: '2px dashed #aaa',
                    flexDirection: 'column',
                    color: 'grey.500',
                    '&:hover': { bgcolor: 'grey.200' },
                  }}
                  onClick={handleUploadClick}
                >
                  {previewUrl ? (
                    <img src={previewUrl} alt="Preview" />
                  ) : (
                    <>
                      <IconButton color="primary" size="large">
                        <AddCircleOutlineIcon sx={{ fontSize: 48 }} />
                      </IconButton>
                      <Typography variant="body2" color="text.secondary">
                        Upload Image
                      </Typography>
                    </>
                  )}
                </Box>
                {formik.errors.images && formik.touched.images && (
                  <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                    {formik.errors.images as string}
                  </Typography>
                )}
                <Button type="submit" variant="contained" color="primary" disabled={isUploading} sx={{ mt: 2 }}>
                  {isUploading ? 'Uploading...' : 'Submit'}
                </Button>
              </form>
            </>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default DashboardPage;
