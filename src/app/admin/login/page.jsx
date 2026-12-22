'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Card, CardContent, TextField, Button, Alert, Typography } from '@mui/material';
import AdminTheme from '@/components/admin/AdminTheme';
import Logo from '@/components/common/Logo';

export default function LoginPage() {
  const router = useRouter();
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      const r = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      const d = await r.json();
      if (r.ok) { router.replace('/admin/enquiries'); return; }
      setErr(d.error || 'Login failed');
    } catch { setErr('Network error'); }
    setBusy(false);
  }

  return (
    <AdminTheme>
      <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2 }}>
        <Card sx={{ width: '100%', maxWidth: 400 }}>
          <CardContent sx={{ p: 4 }} component="form" onSubmit={submit}>
            <Box sx={{ bgcolor: '#fff', borderRadius: 3, p: 1, display: 'inline-block', lineHeight: 0, mb: 2 }}><Logo height={40} /></Box>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>Admin sign in</Typography>
            {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}
            <TextField label="Email" type="email" fullWidth required autoComplete="username" sx={{ mb: 2 }} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
            <TextField label="Password" type="password" fullWidth required autoComplete="current-password" sx={{ mb: 3 }} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
            <Button type="submit" variant="contained" fullWidth size="large" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</Button>
          </CardContent>
        </Card>
      </Box>
    </AdminTheme>
  );
}
