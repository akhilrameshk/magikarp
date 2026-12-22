'use client';
import { Box } from '@mui/material';
import FeatureCard from '../common/FeatureCard';

// Spaced grid: each card stands on its own with a clear gap between cards.
export function GridPanel({ children, md = 3 }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,1fr)', md: `repeat(${md},1fr)` },
        gap: { xs: 2.5, md: 3 },
      }}
    >
      {children}
    </Box>
  );
}

// Reusable grid: pass an array of {icon,title,text,color}.
export default function CardGrid({ items, md = 3 }) {
  return (
    <GridPanel md={md}>
      {items.map((it) => <FeatureCard key={it.title} {...it} />)}
    </GridPanel>
  );
}