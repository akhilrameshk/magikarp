'use client';
import { Button } from '@mui/material';
import Link from 'next/link';
import { brand } from '@/theme/theme';

export default function GradientButton({ href, children, size = 'large', sx, ...rest }) {
  const link = href ? { component: Link, href } : {};
  return (
    <Button
      {...link}
      {...rest}
      size={size}
      variant="contained"
      disableElevation
      sx={{ background: brand.gradient, color: '#fff', boxShadow: '0 8px 24px rgba(122,43,255,.28)', '&:hover': { filter: 'brightness(1.07)', background: brand.gradient }, ...sx }}
    >
      {children}
    </Button>
  );
}
