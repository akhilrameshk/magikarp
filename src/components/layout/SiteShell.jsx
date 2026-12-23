'use client';
import { Box } from '@mui/material';
import { SiteProvider } from '../common/SiteContext';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFab from './WhatsAppFab';
import ChatWidget from '../chat/ChatWidget';

export default function SiteShell({ site, children }) {
  return (
    <SiteProvider value={site}>
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '100vw', overflowX: 'hidden', position: 'relative' }}>
        <Header />
        <Box component="main" sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
        <Footer />
      </Box>
      <WhatsAppFab />
      {site.chatbotEnabled !== false && <ChatWidget />}
    </SiteProvider>
  );
}