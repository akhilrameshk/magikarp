'use client';
import { Box, Container, Typography, Stack, Button } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import GradientButton from '../common/GradientButton';
import { useSite } from '../common/SiteContext';
import { brand } from '@/theme/theme';

const MOBILE_SEA = 'linear-gradient(180deg, #17509E 0%, #1D62B6 55%, #2272C4 100%)';

export default function HomeHero() {
  const site = useSite();
  return (
    <Box
      sx={{
        position: 'relative', overflow: 'hidden', isolation: 'isolate',
        minHeight: { xs: 'auto', md: 760 },
        display: 'flex', alignItems: 'flex-start',
        backgroundColor: '#1D62B6',
        backgroundImage: { xs: MOBILE_SEA, md: 'url(/hero-sea-poster.jpg)' },
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}
    >
      {/* sea video: bottom strip on mobile, full background on desktop */}
      <Box
        component="video"
        autoPlay muted loop playsInline preload="auto"
        poster="/hero-sea-poster.jpg"
        aria-hidden="true"
        tabIndex={-1}
        sx={{
          position: 'absolute', left: 0, right: 0,
          top: { xs: 'auto', md: 0 }, bottom: { xs: 0, md: 'auto' },
          width: '100%', height: { xs: 380, md: '100%' },
          objectFit: 'cover', objectPosition: 'center', zIndex: -3, pointerEvents: 'none',
          WebkitMaskImage: { xs: 'linear-gradient(180deg, transparent 0%, #000 30%)', md: 'none' },
          maskImage: { xs: 'linear-gradient(180deg, transparent 0%, #000 30%)', md: 'none' },
          '@media (prefers-reduced-motion: reduce)': { display: 'none' },
        }}
      >
        <source src="/hero-sea.mp4" type="video/mp4" />
      </Box>

      {/* soft blue shade at the top so the text is readable (desktop) */}
      <Box
        sx={{
          position: 'absolute', inset: 0, zIndex: -2, pointerEvents: 'none',
          background: {
            xs: 'none',
            md: 'linear-gradient(180deg, rgba(10,40,110,.60) 0%, rgba(10,40,110,.38) 38%, rgba(10,40,110,0) 68%)',
          },
        }}
      />

      {/* flowing wave at the bottom, melts into the page */}
      <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: { xs: 54, md: 90 }, zIndex: -1, pointerEvents: 'none', overflow: 'hidden', lineHeight: 0 }}>
        <Box
          component="svg"
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          sx={{
            width: '200%', height: '100%', display: 'block',
            fill: (t) => t.palette.background.default,
            animation: 'waveflow 16s linear infinite',
            '@keyframes waveflow': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        >
          <path d="M0,60 C180,100 360,100 720,60 C1080,20 1260,20 1440,60 C1620,100 1800,100 2160,60 C2520,20 2700,20 2880,60 L2880,120 L0,120 Z" />
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 11 }, pb: { xs: 36, md: 12 } }}>
        <Box sx={{ textAlign: 'center', maxWidth: 820, mx: 'auto' }}>
          <Typography variant="overline" sx={{ color: '#DCEBFF', fontWeight: 800, letterSpacing: '.18em' }}>FUTURE FABRICATION</Typography>
          <Typography variant="h1" sx={{ color: '#fff', fontSize: { xs: '2.2rem', sm: '3.2rem', md: '4rem' }, mt: 1, textShadow: '0 2px 20px rgba(0,30,90,.40)' }}>{site.heroTitle}</Typography>
          <Typography sx={{ color: '#fff', mt: { xs: 2, md: 3 }, fontSize: { xs: '1rem', md: '1.25rem' }, maxWidth: 640, mx: 'auto', textShadow: '0 1px 12px rgba(0,30,90,.40)' }}>{site.heroSub}</Typography>

          <Box sx={{ mt: { xs: 3, md: 4.5 }, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: { xs: 1.5, md: 2 } }}>
            <Box sx={{ width: { xs: '100%', sm: 'auto' }, '& > *': { width: { xs: '100%', sm: 'auto' } } }}>
              <GradientButton href="/contact#quote">Request Quote</GradientButton>
            </Box>
            <Button
              size="large" variant="contained" disableElevation href="/vision"
              sx={{ flex: { xs: 1, sm: 'none' }, background: '#fff', color: brand.deep, '&:hover': { background: '#EAF3FF' } }}
            >
              Our vision
            </Button>
            <Button
              size="large" variant="contained" disableElevation
              startIcon={<WhatsAppIcon />} href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer"
              sx={{ flex: { xs: 1, sm: 'none' }, background: '#25D366', color: '#fff', '&:hover': { background: '#1EBE5A' } }}
            >
              WhatsApp
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}