'use client';

import React from 'react';
import { TextField, TextFieldProps } from '@mui/material';

export interface BaseInputProps extends Omit<TextFieldProps, 'variant'> {
  variant?: 'outlined' | 'filled' | 'standard';
}

const BaseInput: React.FC<BaseInputProps> = ({
  variant = 'outlined',
  fullWidth = true,
  InputLabelProps,
  ...props
}) => {
  return (
    <TextField
      variant={variant}
      fullWidth={fullWidth}
      InputLabelProps={{
        shrink: true,
        sx: { fontSize: '1.1rem', fontWeight: 500, ...InputLabelProps?.sx },
        ...InputLabelProps,
      }}
      {...props}
    />
  );
};

export default BaseInput;
