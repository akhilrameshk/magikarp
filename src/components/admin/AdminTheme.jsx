'use client';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import adminTheme from '@/theme/adminTheme';

export default function AdminTheme({ children }) {
  return (
    <ThemeProvider theme={adminTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>{children}</Box>
    </ThemeProvider>
  );
}
