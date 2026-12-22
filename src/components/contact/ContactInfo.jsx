'use client';
import { Card, CardContent, Stack, Typography, Box } from '@mui/material';
import MailOutline from '@mui/icons-material/MailOutline';
import PhoneOutlined from '@mui/icons-material/PhoneOutlined';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import WhatsApp from '@mui/icons-material/WhatsApp';
import { useSite } from '../common/SiteContext';

export default function ContactInfo() {
  const site = useSite();
  const rows = [
    [MailOutline, 'Email', site.email],
    [PhoneOutlined, 'Phone', site.phone],
    [WhatsApp, 'WhatsApp', `+${site.whatsapp}`],
    [PlaceOutlined, 'Location', site.address],
  ];
  return (
    <Card><CardContent sx={{ p: 3.5 }}>
      <Typography variant="h5" gutterBottom>Get in touch</Typography>
      <Stack spacing={2.5} sx={{ mt: 2 }}>
        {rows.map(([I, label, val]) => (
          <Box key={label} sx={{ display: 'flex', gap: 2 }}>
            <Box sx={{ width: 44, height: 44, borderRadius: 3, bgcolor: '#E3F1FF', color: 'primary.main', display: 'grid', placeItems: 'center', flexShrink: 0 }}><I /></Box>
            <Box><Typography variant="body2" color="text.secondary">{label}</Typography><Typography sx={{ fontWeight: 700, wordBreak: 'break-word' }}>{val}</Typography></Box>
          </Box>
        ))}
      </Stack>
    </CardContent></Card>
  );
}
