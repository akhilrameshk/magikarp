'use client';
import { useState, useRef, useEffect } from 'react';
import { Box, Fab, Paper, Typography, IconButton, TextField, CircularProgress, Collapse } from '@mui/material';
import ChatBubbleOutline from '@mui/icons-material/ChatBubbleOutline';
import Close from '@mui/icons-material/Close';
import Send from '@mui/icons-material/Send';
import { brand } from '@/theme/theme';

const HELLO = { role: 'assistant', content: 'Hi! I am the Magikarp assistant. Ask me about our services or roadmap.' };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([HELLO]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [sid, setSid] = useState('');
  const end = useRef(null);

  useEffect(() => {
    let id = '';
    try { id = sessionStorage.getItem('mk_sid') || ''; } catch {}
    if (!id) {
      id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2));
      try { sessionStorage.setItem('mk_sid', id); } catch {}
    }
    setSid(id);
  }, []);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, open]);

  async function send(e) {
    e?.preventDefault();
    const t = text.trim();
    if (!t || busy) return;
    const next = [...msgs, { role: 'user', content: t }];
    setMsgs(next); setText(''); setBusy(true);
    try {
      const r = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: sid, messages: next.filter((m) => m !== HELLO) }),
      });
      const d = await r.json();
      setMsgs((m) => [...m, { role: 'assistant', content: d.reply || 'Sorry, something went wrong.' }]);
    } catch {
      setMsgs((m) => [...m, { role: 'assistant', content: 'Network problem. Please try again or use WhatsApp.' }]);
    } finally { setBusy(false); }
  }

  return (
    <>
      <Collapse in={open} unmountOnExit sx={{ position: 'fixed', right: { xs: 8, sm: 20 }, bottom: 90, zIndex: 1300, width: { xs: 'calc(100vw - 16px)', sm: 370 } }}>
        <Paper elevation={8} sx={{ borderRadius: 6, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: { xs: '70vh', sm: 480 } }}>
          <Box sx={{ background: brand.gradient, color: '#fff', px: 2, py: 1.5, display: 'flex', alignItems: 'center' }}>
            <Typography sx={{ flex: 1, fontWeight: 800 }}>Magikarp Assistant</Typography>
            <IconButton size="small" aria-label="Close chat" onClick={() => setOpen(false)} sx={{ color: '#fff' }}><Close /></IconButton>
          </Box>
          <Box sx={{ flex: 1, overflowY: 'auto', p: 2, bgcolor: '#F6FAFF', display: 'flex', flexDirection: 'column', gap: 1.2 }} aria-live="polite">
            {msgs.map((m, i) => (
              <Box key={i} sx={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%', px: 1.8, py: 1, borderRadius: 4, fontSize: 14.5, whiteSpace: 'pre-wrap',
                bgcolor: m.role === 'user' ? brand.deep : '#fff', color: m.role === 'user' ? '#fff' : 'text.primary', border: m.role === 'user' ? 'none' : '1px solid rgba(26,87,168,.12)' }}>
                {m.content}
              </Box>
            ))}
            {busy && <CircularProgress size={20} sx={{ ml: 1 }} />}
            <div ref={end} />
          </Box>
          <Box component="form" onSubmit={send} sx={{ p: 1.2, display: 'flex', gap: 1, borderTop: '1px solid rgba(26,87,168,.1)' }}>
            <TextField size="small" fullWidth placeholder="Type your question" value={text} onChange={(e) => setText(e.target.value)} slotProps={{ htmlInput: { maxLength: 600, 'aria-label': 'Your message' } }} />
            <IconButton type="submit" aria-label="Send" disabled={busy || !text.trim()} sx={{ bgcolor: brand.deep, color: '#fff', '&:hover': { bgcolor: brand.blue } }}><Send fontSize="small" /></IconButton>
          </Box>
        </Paper>
      </Collapse>
      <Fab aria-label="Open chat" onClick={() => setOpen((o) => !o)} sx={{ position: 'fixed', right: 20, bottom: 20, zIndex: 1300, background: brand.gradient, color: '#fff' }}>
        {open ? <Close /> : <ChatBubbleOutline />}
      </Fab>
    </>
  );
}
