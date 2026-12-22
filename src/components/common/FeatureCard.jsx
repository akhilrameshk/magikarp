'use client';
import { Box, Typography } from '@mui/material';
import Icon from './Icon';
import { brand } from '@/theme/theme';

export default function FeatureCard({ icon, title, text, color }) {
  return (
    <Box sx={{ height: '100%', p: { xs: 3, md: 3.5 }, bgcolor: '#fff', transition: 'background-color .25s', '&:hover': { bgcolor: '#F4F9FF' }, '&:hover .feat-icon': { transform: 'scale(1.08) rotate(-4deg)' } }}>
      {/* one line: icon + title */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
        <Box
          className="feat-icon"
          sx={{
            width: 48, height: 48, borderRadius: '16px', flexShrink: 0, display: 'grid', placeItems: 'center', color: '#fff',
            background: color ? `linear-gradient(135deg, ${color}, ${brand.violet})` : brand.gradient,
            boxShadow: '0 10px 22px rgba(43,75,255,.28)', transition: 'transform .25s',
          }}
        >
          <Icon name={icon} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 800, whiteSpace: 'nowrap' }}>{title}</Typography>
      </Box>
      <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>{text}</Typography>
    </Box>
  );
}