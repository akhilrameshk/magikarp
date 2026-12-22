'use client';
import { Box, Container, Typography, Stack, Button } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import GradientButton from './GradientButton';
import { useSite } from './SiteContext';
import { brand } from '@/theme/theme';

export default function CTABand({ title = 'Have something to make?', text = 'Tell us about your idea - we reply quickly.' }) {
  const site = useSite();
  return (
    <Container maxWidth="lg" sx={{ pb: { xs: 7, md: 10 } }}>
      <Box
        sx={{
          position: 'relative', overflow: 'hidden', borderRadius: '36px',
          p: { xs: 4, md: 8 }, textAlign: 'center', color: '#fff',
          background: `radial-gradient(circle at 12% 15%, rgba(0,200,240,.40), transparent 45%), radial-gradient(circle at 92% 90%, rgba(224,43,255,.40), transparent 45%), linear-gradient(135deg, ${brand.deep}, #4B2FD6)`,
          boxShadow: '0 30px 70px rgba(43,75,255,.28)',
        }}
      >
        <Box sx={{ position: 'absolute', right: { xs: -70, md: 30 }, bottom: -50, width: { xs: 220, md: 300 }, aspectRatio: '1', opacity: 0.12, backgroundImage: 'url(/logo-mark.png)', backgroundSize: 'contain', backgroundRepeat: 'no-repeat', pointerEvents: 'none' }} />
        <Box sx={{ position: 'relative' }}>
          <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.6rem' }, fontWeight: 800 }}>{title}</Typography>
          <Typography sx={{ mt: 1.5, mb: 4, opacity: 0.92, fontSize: { xs: '1rem', md: '1.15rem' } }}>{text}</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" alignItems="center">
            <GradientButton href="/contact#quote" sx={{ background: '#fff', color: brand.deep, boxShadow: 'none', '&:hover': { background: '#EAF3FF' } }}>
              Request Quote
            </GradientButton>
            <Button
              size="large" variant="contained" disableElevation startIcon={<WhatsAppIcon />}
              href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer"
              sx={{ bgcolor: '#25D366', color: '#fff', '&:hover': { bgcolor: '#1EBE5A' } }}
            >
              WhatsApp us
            </Button>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
}