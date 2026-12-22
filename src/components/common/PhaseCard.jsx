'use client';
import { Card, CardContent, Box, Chip, Typography } from '@mui/material';
import Icon from './Icon';

export default function PhaseCard({ phase }) {
  const muted = phase.status === 'Research only' || phase.status === 'Theory only';
  return (
    <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden', bgcolor: muted ? '#FBF7FF' : '#fff' }}>
      <Box sx={{ position: 'absolute', inset: '0 0 auto 0', height: 5, background: phase.color }} />
      <CardContent sx={{ p: 3.5 }}>
        {/* icon | title + status | number - all in one row */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
          <Box sx={{ width: 56, height: 56, borderRadius: 3, flexShrink: 0, display: 'grid', placeItems: 'center', color: '#fff', bgcolor: phase.color }}>
            <Icon name={phase.icon} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h6" sx={{ lineHeight: 1.2 }}>{phase.title}</Typography>
            <Chip
              size="small"
              label={phase.status}
              sx={{ mt: 0.6, fontWeight: 700, bgcolor: muted ? '#F1E4FF' : '#E3F1FF', color: muted ? '#6A1FB0' : '#1A57A8' }}
            />
          </Box>
          <Typography sx={{ fontSize: '2.2rem', fontWeight: 800, lineHeight: 1, color: 'rgba(15,27,51,.08)' }}>0{phase.n}</Typography>
        </Box>
        <Typography color="text.secondary">{phase.text}</Typography>
      </CardContent>
    </Card>
  );
}