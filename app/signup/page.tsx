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
import { useSignUpMutation } from '@/lib/api/authApi';
import { apiClient } from '@/lib/apiClient';

interface SignUpFormValues {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const validationSchema = Yup.object({
  username: Yup.string()
    .matches(/^[\w.@+-]+$/, 'Username may contain only letters, numbers, and @/./+/-/_ characters')
    .min(2, 'Username must be at least 2 characters')
    .required('Username is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

const SignUpPage: React.FC = () => {
  const router = useRouter();
  const [signUp, { isLoading, error }] = useSignUpMutation();

  const getErrorMessage = (err: unknown): string => {
    if (err && typeof err === 'object' && 'data' in err) {
      const errorData = err.data;
      if (errorData && typeof errorData === 'object' && 'message' in errorData) {
        return String(errorData.message);
      }
    }
    return 'Sign up failed. Please try again.';
  };

  const formik = useFormik<SignUpFormValues>({
    initialValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const { confirmPassword, ...signUpData } = values;
        const result = await signUp(signUpData).unwrap();
        // Store both tokens using API client
        apiClient.setTokens(result.access, result.refresh);
        // Redirect to home page
        router.push('/login');
      } catch (err) {
        console.error('Sign up failed:', err);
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
      {/* Left Side - Sign Up Form */}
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
              Create Account
            </Typography>
            
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 4 }}
            >
            Sign up to start your journey with us
          </Typography>

          <Box component="form" onSubmit={formik.handleSubmit}>
            {error ? (
              <Alert severity="error" sx={{ mb: 3 }}>
                {getErrorMessage(error)}
              </Alert>
            ) : null}

              <Box sx={{ mb: 3 }}>
                <BaseInput
                  label="Username"
                  type="text"
                  name="username"
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.username && Boolean(formik.errors.username)}
                  helperText={formik.touched.username && formik.errors.username}
                  autoComplete="username"
                  autoFocus
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <BaseInput
                  label="Email"
                  type="email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                  autoComplete="email"
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <PasswordInput
                  label="Password"
                  name="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.password && Boolean(formik.errors.password)}
                  helperText={formik.touched.password && formik.errors.password}
                  autoComplete="new-password"
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <PasswordInput
                  label="Confirm Password"
                  name="confirmPassword"
                  value={formik.values.confirmPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
                  helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
                  autoComplete="new-password"
                />
              </Box>

              <BaseButton
                type="submit"
                fullWidth
                size="large"
                loading={isLoading}
                sx={{ mb: 2, py: 1.5 }}
              >
                Sign Up
              </BaseButton>

              <Divider sx={{ my: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  OR
                </Typography>
              </Divider>

              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  Already have an account?{' '}
                  <MuiLink
                    component={Link}
                    href="/login"
                    sx={{ textDecoration: 'none', fontWeight: 600 }}
                  >
                    Sign In
                  </MuiLink>
                </Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Right Side - Photo Gallery Image */}
      <Box
        sx={{
          flex: 1,
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'flex-end',
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=1200)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Box
          sx={{
            color: 'white',
            mb: 5,
            ml: 5,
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

export default SignUpPage;
