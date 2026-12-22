'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Box, Typography, Paper, Stack, Select, MenuItem, TextField, Button, Divider, Alert } from '@mui/material';
import ArrowBack from '@mui/icons-material/ArrowBack';
import Delete from '@mui/icons-material/Delete';
import { STATUS } from '@/components/admin/StatusChip';

export default function EnquiryDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [e, setE] = useState(null);
  const [note, setNote] = useState('');
  const [reply, setReply] = useState({ subject: '', body: '' });
  const [msg, setMsg] = useState(null);

  const load = async () => {
    const r = await fetch(`/api/admin/enquiries/${id}`);
    if (r.ok) { const d = await r.json(); setE(d); setReply((p) => ({ ...p, subject: p.subject || `Re: your enquiry - Magikarp` })); }
  };
  useEffect(() => { load(); }, [id]);

  const patch = async (body) => {
    const r = await fetch(`/api/admin/enquiries/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (r.ok) setE(await r.json());
  };
  async function sendReply() {
    setMsg(null);
    const r = await fetch(`/api/admin/enquiries/${id}/reply`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reply) });
    const d = await r.json();
    if (r.ok) { setMsg({ s: 'success', t: 'Reply sent' }); setReply({ subject: reply.subject, body: '' }); load(); } else setMsg({ s: 'error', t: d.error || 'Failed' });
  }
  async function remove() {
    if (!confirm('Delete this enquiry permanently?')) return;
    await fetch(`/api/admin/enquiries/${id}`, { method: 'DELETE' });
    router.replace('/admin/enquiries');
  }
  if (!e) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ maxWidth: 900 }}>
      <Button startIcon={<ArrowBack />} onClick={() => router.push('/admin/enquiries')} sx={{ mb: 2 }}>Back</Button>
      <Paper sx={{ p: { xs: 2.5, md: 4 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={2}>
          <Box><Typography variant="h5" sx={{ fontWeight: 800 }}>{e.name}</Typography>
            <Typography color="text.secondary">{e.email}{e.phone ? ` | ${e.phone}` : ''}</Typography>
            <Typography color="text.secondary" variant="body2">{new Date(e.createdAt).toLocaleString()}</Typography></Box>
          <Select size="small" value={e.status} onChange={(ev) => patch({ status: ev.target.value })} sx={{ minWidth: 160 }}>
            {Object.entries(STATUS).map(([k, v]) => <MenuItem key={k} value={k}>{v.label}</MenuItem>)}
          </Select>
        </Stack>
        <Divider sx={{ my: 3 }} />
        <Typography variant="body2" color="text.secondary">Company: {e.company || '-'} | Type: {e.projectType || '-'} | Budget: {e.budget || '-'}</Typography>
        <Typography sx={{ mt: 2, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{e.message}</Typography>
      </Paper>

      <Paper sx={{ p: { xs: 2.5, md: 4 }, mt: 3 }}>
        <Typography variant="h6" gutterBottom>Reply by email</Typography>
        {msg && <Alert severity={msg.s} sx={{ mb: 2 }}>{msg.t}</Alert>}
        <TextField fullWidth size="small" label="Subject" value={reply.subject} onChange={(x) => setReply({ ...reply, subject: x.target.value })} sx={{ mb: 2 }} />
        <TextField fullWidth multiline minRows={4} label="Message" value={reply.body} onChange={(x) => setReply({ ...reply, body: x.target.value })} />
        <Button variant="contained" sx={{ mt: 2 }} onClick={sendReply} disabled={!reply.body.trim()}>Send reply</Button>
        {e.replies?.length > 0 && (<Box sx={{ mt: 3 }}><Typography variant="subtitle2" color="text.secondary">Sent replies</Typography>
          {e.replies.map((r, i) => <Typography key={i} variant="body2" sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>{new Date(r.at).toLocaleString()} - {r.body}</Typography>)}</Box>)}
      </Paper>

      <Paper sx={{ p: { xs: 2.5, md: 4 }, mt: 3 }}>
        <Typography variant="h6" gutterBottom>Internal notes</Typography>
        {e.notes?.map((n, i) => <Typography key={i} variant="body2" sx={{ mb: 1 }}>{new Date(n.at).toLocaleString()} - {n.text}</Typography>)}
        <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
          <TextField fullWidth size="small" placeholder="Add a note" value={note} onChange={(x) => setNote(x.target.value)} />
          <Button variant="outlined" onClick={async () => { await patch({ note }); setNote(''); }} disabled={!note.trim()}>Add</Button>
        </Stack>
      </Paper>
      <Button color="error" startIcon={<Delete />} onClick={remove} sx={{ mt: 3 }}>Delete enquiry</Button>
    </Box>
  );
}
