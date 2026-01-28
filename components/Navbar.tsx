'use client';

import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import { BaseButton } from './base';
import { useRouter } from 'next/navigation';

const Navbar: React.FC = () => {
  const router = useRouter();

  const handleLogin = () => {
    router.push('/login');
  };

  const handleSignUp = () => {
    router.push('/signup');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Photo Gallery
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <BaseButton
            variant="outlined"
            color="inherit"
            onClick={handleLogin}
          >
            Login
          </BaseButton>
          <BaseButton
            variant="contained"
            color="secondary"
            onClick={handleSignUp}
          >
            Sign Up
          </BaseButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
