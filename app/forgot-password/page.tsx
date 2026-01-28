'use client';

import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Link as MuiLink,
  Alert,
} from '@mui/material';
import { BaseInput, BaseButton } from '@/components/base';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface ForgotPasswordFormValues {
  email: string;
}

const validationSchema = Yup.object({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
});

const ForgotPasswordPage: React.FC = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formik = useFormik<ForgotPasswordFormValues>({
    initialValues: {
      email: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Add your forgot password API call here
        // Example: await forgotPassword(values.email);
        console.log('Forgot password for:', values.email);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        setSuccess(true);
      } catch (err) {
        setError('Failed to send reset email. Please try again.');
        console.error('Forgot password failed:', err);
      } finally {
        setIsLoading(false);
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
      {/* Left Side - Forgot Password Form */}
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
              Forgot Password?
            </Typography>
            
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 4 }}
            >
              {success
                ? "We've sent password reset instructions to your email"
                : "Enter your email address and we'll send you instructions to reset your password"}
            </Typography>

            {success ? (
              <Box>
                <Alert severity="success" sx={{ mb: 3 }}>
                  Password reset email sent successfully! Please check your inbox.
                </Alert>
                
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Didn&apos;t receive the email?
                  </Typography>
                  <BaseButton
                    variant="outlined"
                    fullWidth
                    onClick={() => setSuccess(false)}
                    sx={{ mb: 2 }}
                  >
                    Try Again
                  </BaseButton>
                  
                  <MuiLink
                    component={Link}
                    href="/login"
                    sx={{ textDecoration: 'none', fontWeight: 600 }}
                  >
                    Back to Login
                  </MuiLink>
                </Box>
              </Box>
            ) : (
              <Box component="form" onSubmit={formik.handleSubmit}>
                {error ? (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                  </Alert>
                ) : null}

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
                    autoFocus
                  />
                </Box>

                <BaseButton
                  type="submit"
                  fullWidth
                  size="large"
                  loading={isLoading}
                  sx={{ mb: 3, py: 1.5 }}
                >
                  Send Reset Link
                </BaseButton>

                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary">
                    Remember your password?{' '}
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
            )}
          </Box>
        </Container>
      </Box>

      {/* Right Side - Photo Gallery Image */}
      <Box
        sx={{
          flex: 1,
          display: { xs: 'none', md: 'block' },
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          // position: 'relative',
        }}
      >
        <Box
          sx={{
            // position: 'absolute',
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

export default ForgotPasswordPage;
