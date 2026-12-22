'use client';
import { useState } from 'react';
import { Box, TextField, MenuItem, Alert, Button, Typography, Stack } from '@mui/material';
import Grid from '@mui/material/Grid2';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import GradientButton from '../common/GradientButton';
import { useSite } from '../common/SiteContext';

const types = ['Prototype', 'Custom part', 'Small batch', 'Design review', 'Consulting', 'Other'];
const budgets = ['Under Rs 5,000', 'Rs 5,000 - 25,000', 'Rs 25,000 - 1,00,000', 'Above Rs 1,00,000', 'Not sure'];
const empty = { name: '', email: '', phone: '', company: '', projectType: '', budget: '', message: '', website: '' };

export default function QuoteForm() {
  const site = useSite();
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ busy: false, ok: false, err: '' });
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setState({ busy: true, ok: false, err: '' }); setErrors({});
    try {
      const r = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      const d = await r.json();
      if (r.ok) { setState({ busy: false, ok: true, err: '' }); setF(empty); }
      else { setErrors(d.errors || {}); setState({ busy: false, ok: false, err: d.error || 'Something went wrong' }); }
    } catch {
      setState({ busy: false, ok: false, err: 'Network error. Please try WhatsApp instead.' });
    }
  }

  const waText = encodeURIComponent(`Hi Magikarp, I am ${f.name || '...'}. ${f.message || 'I would like a quote.'}`);

  return (
    <Box component="form" onSubmit={submit} noValidate id="quote" sx={{ scrollMarginTop: 100 }}>
      {state.ok && <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>Thank you! Your enquiry is saved and we will reply by email soon.</Alert>}
      {state.err && <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>{state.err}</Alert>}
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6 }}><TextField label="Your name" required fullWidth value={f.name} onChange={set('name')} error={!!errors.name} helperText={errors.name} autoComplete="name" /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><TextField label="Email" type="email" required fullWidth value={f.email} onChange={set('email')} error={!!errors.email} helperText={errors.email} autoComplete="email" /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><TextField label="Phone / WhatsApp" fullWidth value={f.phone} onChange={set('phone')} autoComplete="tel" /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><TextField label="Company / School (optional)" fullWidth value={f.company} onChange={set('company')} autoComplete="organization" /></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><TextField select label="Project type" fullWidth value={f.projectType} onChange={set('projectType')}>{types.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}</TextField></Grid>
        <Grid size={{ xs: 12, sm: 6 }}><TextField select label="Budget (optional)" fullWidth value={f.budget} onChange={set('budget')}>{budgets.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}</TextField></Grid>
        <Grid size={12}><TextField label="Tell us about your project" required fullWidth multiline minRows={4} value={f.message} onChange={set('message')} error={!!errors.message} helperText={errors.message} slotProps={{ htmlInput: { maxLength: 4000 } }} /></Grid>
        {/* Honeypot - hidden from people, bots fill it */}
        <input type="text" name="website" value={f.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', height: 0, width: 0, opacity: 0 }} />
        <Grid size={12}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
            <GradientButton type="submit" disabled={state.busy}>{state.busy ? 'Sending...' : 'Send enquiry'}</GradientButton>
            <Typography color="text.secondary">or</Typography>
            <Button size="large" variant="outlined" startIcon={<WhatsAppIcon />} href={`https://wa.me/${site.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer" sx={{ color: '#128C7E', borderColor: '#25D366' }}>Send on WhatsApp</Button>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
