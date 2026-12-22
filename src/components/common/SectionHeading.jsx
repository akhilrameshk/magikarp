'use client';
import { Box, Typography } from '@mui/material';
import { brand } from '@/theme/theme';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', light = false }) {
  return (
    <Box sx={{ textAlign: align, maxWidth: 720, mx: align === 'center' ? 'auto' : 0, mb: { xs: 4, md: 6 } }}>
      {eyebrow && (
        <Typography variant="overline" sx={{ fontWeight: 800, letterSpacing: '.14em', background: brand.gradient, WebkitBackgroundClip: 'text', color: 'transparent' }}>
          {eyebrow}
        </Typography>
      )}
      <Typography variant="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.6rem' }, color: light ? '#fff' : 'text.primary', mt: 0.5 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.1rem' }, color: light ? 'rgba(255,255,255,.85)' : 'text.secondary' }}>{subtitle}</Typography>
      )}
    </Box>
  );
}
