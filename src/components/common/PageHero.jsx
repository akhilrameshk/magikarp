'use client';
import { Box, Container, Typography } from '@mui/material';
import { brand } from '@/theme/theme';

// Compact sky-gradient header used on inner pages.
export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <Box sx={{ background: brand.heroGradient, pt: { xs: 9, md: 13 }, pb: { xs: 9, md: 12 }, textAlign: 'center' }}>
      <Container maxWidth="md">
        {eyebrow && <Typography variant="overline" sx={{ color: '#CFE6FF', fontWeight: 800, letterSpacing: '.16em' }}>{eyebrow}</Typography>}
        <Typography variant="h1" sx={{ color: '#fff', fontSize: { xs: '2.2rem', md: '3.4rem' }, mt: 1 }}>{title}</Typography>
        {subtitle && <Typography sx={{ color: 'rgba(255,255,255,.9)', mt: 2.5, fontSize: { xs: '1rem', md: '1.2rem' } }}>{subtitle}</Typography>}
      </Container>
    </Box>
  );
}
