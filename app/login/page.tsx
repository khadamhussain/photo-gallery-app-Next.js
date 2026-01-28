'use client';

import React from 'react';
import {
  Container,
  Typography,
  Box,
  Link as MuiLink,
  Divider,
  Alert,
} from '@mui/material';
import { BaseInput, PasswordInput, BaseButton } from '@/components/base';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useLoginMutation } from '@/lib/api/authApi';
import { apiClient } from '@/lib/apiClient';

interface LoginFormValues {
  email: string;
  password: string;
}

const validationSchema = Yup.object({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const LoginPage: React.FC = () => {
  const router = useRouter();
  const [login, { isLoading, error }] = useLoginMutation();

  const getErrorMessage = (err: unknown): string => {
    if (err && typeof err === 'object' && 'data' in err) {
      const errorData = err.data;
      if (errorData && typeof errorData === 'object' && 'message' in errorData) {
        return String(errorData.message);
      }
    }
    return 'Login failed. Please check your credentials.';
  };

  const formik = useFormik<LoginFormValues>({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const result = await login(values).unwrap();

        apiClient.setTokens(result.access, result.refresh);
        // Redirect to dashboard page
        router.push('/dashboard');
      } catch (err) {
        console.error('Login failed:', err);
      }
    },
  });

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
      }}
    >
      {/* Left Side - Login Form */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 4,
        }}
      >
        <Container maxWidth="sm">
          <Box sx={{ width: '100%', maxWidth: 450 }}>
            <Typography
              variant="h4"
              component="h1"
              gutterBottom
              sx={{ mb: 2, fontWeight: 600 }}
            >
              Welcome Back
            </Typography>
            
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 4 }}
            >
            Sign in to your account to continue
          </Typography>

          <Box component="form" onSubmit={formik.handleSubmit}>
            {error ? (
              <Alert severity="error" sx={{ mb: 3 }}>
                {getErrorMessage(error)}
              </Alert>
            ) : null}

              <Box sx={{ mb: 3 }}>
                <BaseInput
                  label="Email"
                  type="text"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                  autoComplete="email"
                  autoFocus
                />
              </Box>

              <Box sx={{ mb: 2 }}>
                <PasswordInput
                  label="Password"
                  name="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.password && Boolean(formik.errors.password)}
                  helperText={formik.touched.password && formik.errors.password}
                  autoComplete="current-password"
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
                <MuiLink
                  component={Link}
                  href="/forgot-password"
                  variant="body2"
                  sx={{ textDecoration: 'none' }}
                >
                  Forgot Password?
                </MuiLink>
              </Box>

              <BaseButton
                type="submit"
                fullWidth
                size="large"
                loading={isLoading}
                sx={{ mb: 2, py: 1.5 }}
              >
                Sign In
              </BaseButton>

              <Divider sx={{ my: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  OR
                </Typography>
              </Divider>

              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  Don&apos;t have an account?{' '}
                  <MuiLink
                    component={Link}
                    href="/signup"
                    sx={{ textDecoration: 'none', fontWeight: 600 }}
                  >
                    Sign Up
                  </MuiLink>
                </Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: { xs: 'none', md: 'block' },
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Box
          sx={{
            bottom: 40,
            left: 40,
            color: 'white',
          }}
        >
          <Typography variant="h3" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            Photo Gallery
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Capture and share your precious moments
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default LoginPage;
