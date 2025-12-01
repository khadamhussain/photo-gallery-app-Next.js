'use client';

import React from 'react';
import { Button, ButtonProps } from '@mui/material';

export interface BaseButtonProps extends ButtonProps {
  loading?: boolean;
}

const BaseButton: React.FC<BaseButtonProps> = ({
  variant = 'contained',
  color = 'primary',
  fullWidth = false,
  loading = false,
  disabled,
  children,
  ...props
}) => {
  return (
    <Button
      variant={variant}
      color={color}
      fullWidth={fullWidth}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </Button>
  );
};

export default BaseButton;
