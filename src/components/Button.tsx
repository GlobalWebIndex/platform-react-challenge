import { FC } from 'react';
import { Button as MuiButton } from '@mui/material';

interface ButtonProps {
  variant?: 'contained' | 'outlined' | 'text';
  text?: string;
  sx?: object;
  onClick?: any;
  loading?: boolean;
}

const Button: FC<ButtonProps> = ({ text, variant, sx, onClick, loading }) => {
  return (
    <MuiButton variant={variant} sx={sx} onClick={onClick} loading={loading}>
      {text}
    </MuiButton>
  );
};

export default Button;
