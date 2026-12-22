'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, AppBar, Toolbar, IconButton, Button, Typography, useMediaQuery } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Inbox from '@mui/icons-material/Inbox';
import Forum from '@mui/icons-material/Forum';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';
import AdminTheme from './AdminTheme';
import Logo from '../common/Logo';

const items = [
  { label: 'Enquiries', href: '/admin/enquiries', icon: <Inbox /> },
  { label: 'Chat logs', href: '/admin/chats', icon: <Forum /> },
  { label: 'Settings & content', href: '/admin/settings', icon: <Settings /> },
];
const W = 250;

function Nav({ onClick }) {
  const path = usePathname();
  const router = useRouter();
  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.replace('/admin/login');
  }
  return (
    <Box sx={{ p: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ bgcolor: '#fff', borderRadius: 3, p: 1, mb: 3, lineHeight: 0, alignSelf: 'flex-start' }}><Logo height={36} href="/admin/enquiries" /></Box>
      <List sx={{ flex: 1 }}>
        {items.map((i) => (
          <ListItemButton key={i.href} component={Link} href={i.href} selected={path.startsWith(i.href)} onClick={onClick} sx={{ borderRadius: 3, mb: 0.5 }}>
            <ListItemIcon sx={{ minWidth: 40 }}>{i.icon}</ListItemIcon><ListItemText primary={i.label} />
          </ListItemButton>
        ))}
      </List>
      <Button startIcon={<Logout />} onClick={logout} color="inherit">Log out</Button>
    </Box>
  );
}

function Inner({ children }) {
  const [open, setOpen] = useState(false);
  const desktop = useMediaQuery('(min-width:900px)');
  return (
    <Box sx={{ display: 'flex' }}>
      {desktop ? (
        <Drawer variant="permanent" PaperProps={{ sx: { width: W, borderRight: '1px solid rgba(255,255,255,.08)' } }} sx={{ width: W, flexShrink: 0 }}><Nav /></Drawer>
      ) : (
        <>
          <AppBar position="fixed" color="default" elevation={0} sx={{ bgcolor: 'background.paper' }}>
            <Toolbar><IconButton edge="start" aria-label="Open menu" onClick={() => setOpen(true)}><MenuIcon /></IconButton><Typography sx={{ ml: 1, fontWeight: 800 }}>Admin</Typography></Toolbar>
          </AppBar>
          <Drawer open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: W } }}><Nav onClick={() => setOpen(false)} /></Drawer>
        </>
      )}
      <Box component="main" sx={{ flex: 1, minWidth: 0, p: { xs: 2, md: 4 }, pt: { xs: 10, md: 4 } }}>{children}</Box>
    </Box>
  );
}

export default function AdminShell({ children }) {
  return <AdminTheme><Inner>{children}</Inner></AdminTheme>;
}
