'use client';
import { useEffect, useState } from 'react';
import { Box, Typography, Paper, TextField, Button, Switch, FormControlLabel, Alert, Stack } from '@mui/material';

const fields = [
  ['heroTitle', 'Home headline'], ['heroSub', 'Home sub-text', true],
  ['email', 'Contact email'], ['phone', 'Phone'], ['whatsapp', 'WhatsApp number (country code, digits only)'], ['address', 'Address'],
];

export default function SettingsPage() {
  const [s, setS] = useState(null);
  const [msg, setMsg] = useState(null);
  useEffect(() => { fetch('/api/admin/settings').then((r) => r.json()).then(setS); }, []);
  async function save() {
    const r = await fetch('/api/admin/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(s) });
    if (r.ok) { setS(await r.json()); setMsg({ s: 'success', t: 'Saved. Refresh the public site to see changes.' }); } else setMsg({ s: 'error', t: 'Could not save' });
  }
  if (!s) return <Typography>Loading...</Typography>;
  return (
    <Box sx={{ maxWidth: 720 }}>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>Settings & content</Typography>
      <Paper sx={{ p: { xs: 2.5, md: 4 } }}>
        {msg && <Alert severity={msg.s} sx={{ mb: 2 }}>{msg.t}</Alert>}
        <Stack spacing={2.5}>
          {fields.map(([k, label, multi]) => (
            <TextField key={k} label={label} fullWidth multiline={!!multi} minRows={multi ? 3 : 1} value={s[k] ?? ''} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
          ))}
          <FormControlLabel control={<Switch checked={s.chatbotEnabled !== false} onChange={(e) => setS({ ...s, chatbotEnabled: e.target.checked })} />} label="AI chatbot enabled" />
          <Button variant="contained" size="large" onClick={save} sx={{ alignSelf: 'flex-start' }}>Save changes</Button>
        </Stack>
      </Paper>
    </Box>
  );
}
