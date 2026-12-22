'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AppBar, Toolbar, Box, Button, IconButton, Drawer, List, ListItemButton, ListItemText, Container } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Logo from '../common/Logo';
import GradientButton from '../common/GradientButton';
import { navLinks } from '@/lib/siteConfig';

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'rgba(255,255,255,.86)', backdropFilter: 'blur(14px)', color: 'text.primary', borderBottom: '1px solid rgba(26,87,168,.1)' }}>
      <Container maxWidth="lg" disableGutters sx={{ px: { xs: 2, md: 3 } }}>
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 76 }, gap: 3 }}>
          <Logo height={46} />
          <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, flex: 1 }}>
            {navLinks.map((l) => (
              <Button key={l.href} component={Link} href={l.href} sx={{ color: path === l.href ? 'primary.main' : 'text.secondary', fontWeight: path === l.href ? 800 : 600, borderBottom: path === l.href ? '2px solid' : '2px solid transparent', borderRadius: 0 }}>
                {l.label}
              </Button>
            ))}
          </Box>
          <Box sx={{ flex: { xs: 1, md: 0 } }} />
          <GradientButton href="/contact#quote" size="medium" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>Request Quote</GradientButton>
          <IconButton aria-label="Open menu" onClick={() => setOpen(true)} sx={{ display: { md: 'none' } }}><MenuIcon /></IconButton>
        </Toolbar>
      </Container>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: 290, p: 2 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Logo height={38} />
          <IconButton aria-label="Close menu" onClick={() => setOpen(false)}><CloseIcon /></IconButton>
        </Box>
        <List>
          {navLinks.map((l) => (
            <ListItemButton key={l.href} component={Link} href={l.href} selected={path === l.href} onClick={() => setOpen(false)} sx={{ borderRadius: 3 }}>
              <ListItemText primary={l.label} primaryTypographyProps={{ fontWeight: 700 }} />
            </ListItemButton>
          ))}
        </List>
        <GradientButton href="/contact#quote" onClick={() => setOpen(false)} sx={{ mt: 2 }}>Request Quote</GradientButton>
      </Drawer>
    </AppBar>
  );
}
