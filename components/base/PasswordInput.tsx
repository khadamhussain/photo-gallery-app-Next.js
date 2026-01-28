'use client';

import React, { useState } from 'react';
import {
  TextField,
  TextFieldProps,
  IconButton,
  InputAdornment,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

export interface PasswordInputProps extends Omit<TextFieldProps, 'variant' | 'type'> {
  variant?: 'outlined' | 'filled' | 'standard';
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  variant = 'outlined',
  fullWidth = true,
  InputLabelProps,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  return (
    <TextField
      {...props}
      variant={variant}
      fullWidth={fullWidth}
      type={showPassword ? 'text' : 'password'}
      InputLabelProps={{
        shrink: true,
        sx: { fontSize: '1.1rem', fontWeight: 500, ...InputLabelProps?.sx },
        ...InputLabelProps,
      }}
      InputProps={{
        ...props.InputProps,
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              aria-label="toggle password visibility"
              onClick={handleTogglePassword}
              onMouseDown={handleMouseDownPassword}
              edge="end"
            >
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
};

export default PasswordInput;
