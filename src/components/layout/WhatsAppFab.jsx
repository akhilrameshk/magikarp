'use client';
import { Box, Fab } from '@mui/material';
import WhatsApp from '@mui/icons-material/WhatsApp';

const NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918590183545';

export default function WhatsAppFab() {
  return (
    <Box sx={{ position: 'fixed', left: { xs: 16, sm: 20 }, bottom: { xs: 28, sm: 20 }, zIndex: 1200, width: 56, height: 56 }}>
      <Box
        sx={{
          position: 'absolute', inset: 0, borderRadius: '50%', background: '#25D366', opacity: 0.45,
          animation: 'waring 2.2s infinite ease-out',
          '@keyframes waring': { '0%': { transform: 'scale(1)', opacity: 0.45 }, '100%': { transform: 'scale(1.7)', opacity: 0 } },
        }}
      />
      <Fab
        component="a"
        href={`https://wa.me/${NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        sx={{ position: 'relative', bgcolor: '#25D366', color: '#fff', boxShadow: '0 10px 28px rgba(37,211,102,.5)', '&:hover': { bgcolor: '#1EBE5A' } }}
      >
        <WhatsApp />
      </Fab>
    </Box>
  );
}