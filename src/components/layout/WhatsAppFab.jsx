'use client';
import { Fab, Tooltip } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useSite } from '../common/SiteContext';

export default function WhatsAppFab() {
  const site = useSite();
  return (
    <Tooltip title="Chat on WhatsApp" placement="left">
      <Fab aria-label="Chat on WhatsApp" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Magikarp, I have an enquiry.')}`} target="_blank" rel="noopener noreferrer"
        sx={{ position: 'fixed', left: 20, bottom: 20, zIndex: 1200, bgcolor: '#25D366', color: '#fff', '&:hover': { bgcolor: '#1EBE5A' } }}>
        <WhatsAppIcon />
      </Fab>
    </Tooltip>
  );
}
