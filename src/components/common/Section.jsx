'use client';
import { Box, Container } from '@mui/material';

export default function Section({ children, tint = false, id, maxWidth = 'lg', sx }) {
  return (
    <Box id={id} component="section" sx={{ py: { xs: 7, md: 11 }, bgcolor: tint ? '#EEF5FF' : 'transparent', ...sx }}>
      <Container maxWidth={maxWidth}>{children}</Container>
    </Box>
  );
}
