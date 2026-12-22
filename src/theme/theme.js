'use client';
import { createTheme } from '@mui/material/styles';

export const brand = {
  deep: '#1A57A8',
  sky: '#5B9BE0',
  cyan: '#00C8F0',
  blue: '#2B4BFF',
  violet: '#7A2BFF',
  magenta: '#E02BFF',
  ink: '#0F1B33',
  bg: '#F6FAFF',
  gradient: 'linear-gradient(120deg,#00C8F0 0%,#2B4BFF 45%,#7A2BFF 75%,#E02BFF 100%)',
  heroGradient: 'linear-gradient(180deg,#1A57A8 0%,#3F7FCB 38%,#A9CBF0 68%,#F6FAFF 100%)',
};

const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: { main: brand.deep },
    secondary: { main: brand.violet },
    background: { default: brand.bg, paper: '#FFFFFF' },
    text: { primary: brand.ink, secondary: '#51607A' },
  },
  shape: { borderRadius: 20 },
  typography: {
    // Falls back to a normal sans-serif even if the Google font is not loaded
    fontFamily: 'var(--font-jakarta, "Segoe UI"), "Segoe UI", Roboto, Arial, sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 },
    h2: { fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 },
    h3: { fontWeight: 700, letterSpacing: '-0.01em' },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 999, paddingInline: 22 } } },
    MuiCard: { styleOverrides: { root: { boxShadow: '0 8px 30px rgba(26,87,168,0.08)', border: '1px solid rgba(26,87,168,0.08)' } } },
    MuiTextField: { defaultProps: { variant: 'outlined' } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 16, background: '#fff' } } },
  },
});

export default theme;