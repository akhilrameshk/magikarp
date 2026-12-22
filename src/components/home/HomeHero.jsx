'use client';
import Image from 'next/image';
import { Box, Container, Typography, Stack, Button } from '@mui/material';
import Grid from '@mui/material/Grid2';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import GradientButton from '../common/GradientButton';
import { useSite } from '../common/SiteContext';
import { brand } from '@/theme/theme';

export default function HomeHero() {
  const site = useSite();
  return (
    <Box sx={{ background: brand.heroGradient, pt: { xs: 7, md: 11 }, pb: { xs: 10, md: 16 }, overflow: 'hidden' }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
          {/* Fish logo - LEFT on desktop, below the text on mobile */}
          <Grid size={{ xs: 12, md: 5 }} sx={{ order: { xs: 2, md: 1 }, display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ width: { xs: 220, md: 340 }, filter: 'drop-shadow(0 30px 40px rgba(15,27,51,.35))', animation: 'float 6s ease-in-out infinite', '@keyframes float': { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } } }}>
              <Image src="/logo-mark.png" alt="Magikarp fish mark" width={994} height={1024} style={{ width: '100%', height: 'auto' }} priority />
            </Box>
          </Grid>

          {/* Text - RIGHT on desktop */}
          <Grid size={{ xs: 12, md: 7 }} sx={{ order: { xs: 1, md: 2 } }}>
            <Typography variant="overline" sx={{ color: '#CFE6FF', fontWeight: 800, letterSpacing: '.18em' }}>FUTURE FABRICATION</Typography>
            <Typography variant="h1" sx={{ color: '#fff', fontSize: { xs: '2.5rem', sm: '3.2rem', md: '3.8rem' }, mt: 1 }}>{site.heroTitle}</Typography>
            <Typography sx={{ color: 'rgba(255,255,255,.95)', mt: 3, fontSize: { xs: '1.05rem', md: '1.25rem' }, maxWidth: 560 }}>{site.heroSub}</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4.5 }}>
              <GradientButton href="/contact#quote">Request Quote</GradientButton>
              <Button
                size="large"
                variant="contained"
                disableElevation
                href="/vision"
                sx={{ bgcolor: '#fff', color: brand.deep, '&:hover': { bgcolor: '#EAF3FF' } }}
              >
                Our vision
              </Button>
              <Button
                size="large"
                variant="contained"
                disableElevation
                startIcon={<WhatsAppIcon />}
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ bgcolor: '#25D366', color: '#fff', '&:hover': { bgcolor: '#1EBE5A' } }}
              >
                WhatsApp
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}