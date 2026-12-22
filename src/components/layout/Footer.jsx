'use client';
import Link from 'next/link';
import { Box, Container, Typography, Stack } from '@mui/material';
import Grid from '@mui/material/Grid2';
import MailOutline from '@mui/icons-material/MailOutline';
import PhoneOutlined from '@mui/icons-material/PhoneOutlined';
import Logo from '../common/Logo';
import { useSite } from '../common/SiteContext';
import { navLinks } from '@/lib/siteConfig';

export default function Footer() {
  const site = useSite();
  return (
    <Box component="footer" sx={{ bgcolor: '#0F1B33', color: '#C9D6EE', pt: 8, pb: 3 }}>
      <Container maxWidth="lg">
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ bgcolor: '#fff', display: 'inline-block', borderRadius: 4, p: 1.5, lineHeight: 0 }}><Logo height={44} /></Box>
            <Typography sx={{ mt: 2.5, maxWidth: 380 }}>Future Fabrication - {site.heroTitle}</Typography>
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <Typography sx={{ color: '#fff', fontWeight: 800, mb: 1.5 }}>Explore</Typography>
            <Stack spacing={1}>
              {navLinks.map((l) => (
                <Typography key={l.href} component={Link} href={l.href} sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: '#fff' } }}>{l.label}</Typography>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 6, md: 4 }}>
            <Typography sx={{ color: '#fff', fontWeight: 800, mb: 1.5 }}>Contact</Typography>
            <Stack spacing={1.2}>
              <Typography sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><MailOutline fontSize="small" /> {site.email}</Typography>
              <Typography sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><PhoneOutlined fontSize="small" /> {site.phone}</Typography>
            </Stack>
          </Grid>
        </Grid>
        <Typography variant="body2" sx={{ mt: 6, pt: 3, borderTop: '1px solid rgba(255,255,255,.12)', opacity: 0.7 }}>
          © {new Date().getFullYear()} Magikarp. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
