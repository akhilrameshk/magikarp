'use client';
import { createTheme } from '@mui/material/styles';

const adminTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#5B9BE0' },
    secondary: { main: '#B93DF2' },
    background: { default: '#0B1220', paper: '#121C30' },
  },
  shape: { borderRadius: 14 },
  typography: { fontFamily: 'var(--font-jakarta), system-ui, sans-serif', button: { textTransform: 'none', fontWeight: 700 } },
});
export default adminTheme;
