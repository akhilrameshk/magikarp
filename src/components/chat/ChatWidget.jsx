'use client';
import { useState, useRef, useEffect } from 'react';
import { Box, Fab, Paper, Typography, IconButton, TextField, Chip } from '@mui/material';
import ChatBubbleOutline from '@mui/icons-material/ChatBubbleOutline';
import Close from '@mui/icons-material/Close';
import Send from '@mui/icons-material/Send';
import { brand } from '@/theme/theme';

const HELLO = { role: 'assistant', content: 'Hi! I am the Magikarp assistant. Ask me about our services or roadmap.' };
const SUGGESTIONS = ['What do you offer?', 'Tell me about the roadmap', 'How do I get a quote?'];

function TypingDots() {
  return (
    <Box sx={{ alignSelf: 'flex-start', display: 'flex', gap: 0.6, px: 1.8, py: 1.3, bgcolor: '#fff', borderRadius: '18px', border: '1px solid rgba(26,87,168,.12)' }}>
      {[0, 1, 2].map((i) => (
        <Box key={i} sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: brand.sky, animation: 'dot 1s infinite ease-in-out', animationDelay: `${i * 0.15}s`, '@keyframes dot': { '0%,80%,100%': { transform: 'scale(.6)', opacity: 0.5 }, '40%': { transform: 'scale(1)', opacity: 1 } } }} />
      ))}
    </Box>
  );
}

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
  useEffect(() => { if (open) end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, busy, open]);

  async function send(e, override) {
    e?.preventDefault?.();
    const t = (override ?? text).trim();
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
      {open && (
        <Paper
          elevation={12}
          sx={{
            position: 'fixed', zIndex: 1300,
            left: { xs: 12, sm: 'auto' }, right: { xs: 12, sm: 20 },
            bottom: { xs: 96, sm: 96 },
            width: { xs: 'auto', sm: 370 },
            height: { xs: 'min(52vh, 440px)', sm: 480 },
            borderRadius: '24px', overflow: 'hidden',
            display: 'flex', flexDirection: 'column',
            boxShadow: '0 20px 60px rgba(15,27,51,.30)',
            animation: 'chatpop .22s ease-out',
            '@keyframes chatpop': { from: { opacity: 0, transform: 'translateY(14px) scale(.97)' }, to: { opacity: 1, transform: 'none' } },
          }}
        >
          <Box sx={{ background: brand.gradient, color: '#fff', px: 2, py: 1.4, display: 'flex', alignItems: 'center', gap: 1.4 }}>
            <Box sx={{ position: 'relative', width: 40, height: 40, borderRadius: '50%', bgcolor: '#fff', flexShrink: 0, display: 'grid', placeItems: 'center' }}>
              <Box sx={{ width: 28, height: 28, backgroundImage: 'url(/logo-mark.png)', backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }} />
              <Box sx={{ position: 'absolute', right: 0, bottom: 0, width: 11, height: 11, borderRadius: '50%', bgcolor: '#2EE66B', border: '2px solid #fff' }} />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ fontWeight: 800, lineHeight: 1.15 }}>Magikarp Assistant</Typography>
              <Typography sx={{ fontSize: 12, opacity: 0.9 }}>Online - ask me anything</Typography>
            </Box>
            <IconButton size="small" aria-label="Close chat" onClick={() => setOpen(false)} sx={{ color: '#fff' }}><Close /></IconButton>
          </Box>

          <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', p: 2, bgcolor: '#F6FAFF', display: 'flex', flexDirection: 'column', gap: 1.2 }} aria-live="polite">
            {msgs.map((m, i) => (
              <Box key={i} sx={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%', px: 1.8, py: 1, borderRadius: '18px', fontSize: 14.5, lineHeight: 1.5, whiteSpace: 'pre-wrap',
                bgcolor: m.role === 'user' ? brand.deep : '#fff', color: m.role === 'user' ? '#fff' : 'text.primary',
                border: m.role === 'user' ? 'none' : '1px solid rgba(26,87,168,.12)', boxShadow: '0 2px 8px rgba(26,87,168,.06)' }}>
                {m.content}
              </Box>
            ))}
            {msgs.length === 1 && !busy && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 0.5 }}>
                {SUGGESTIONS.map((q) => (
                  <Chip key={q} label={q} clickable onClick={() => send(null, q)} variant="outlined" sx={{ bgcolor: '#fff', borderColor: 'rgba(26,87,168,.3)', color: brand.deep, fontWeight: 600 }} />
                ))}
              </Box>
            )}
            {busy && <TypingDots />}
            <div ref={end} />
          </Box>

          <Box component="form" onSubmit={send} sx={{ p: 1.2, display: 'flex', gap: 1, alignItems: 'center', borderTop: '1px solid rgba(26,87,168,.1)', bgcolor: '#fff' }}>
            <TextField
              size="small" fullWidth placeholder="Type your question" value={text} onChange={(e) => setText(e.target.value)}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 999, bgcolor: '#F6FAFF' } }}
              slotProps={{ htmlInput: { maxLength: 600, 'aria-label': 'Your message' } }}
            />
            <IconButton type="submit" aria-label="Send" disabled={busy || !text.trim()} sx={{ bgcolor: brand.deep, color: '#fff', width: 40, height: 40, '&:hover': { bgcolor: brand.blue }, '&.Mui-disabled': { bgcolor: 'rgba(26,87,168,.25)', color: '#fff' } }}>
              <Send fontSize="small" />
            </IconButton>
          </Box>
        </Paper>
      )}

      <Box sx={{ position: 'fixed', right: { xs: 16, sm: 20 }, bottom: { xs: 28, sm: 20 }, zIndex: 1300, width: 56, height: 56 }}>
        {!open && (
          <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', background: brand.gradient, opacity: 0.45, animation: 'ring 2.2s infinite ease-out',
            '@keyframes ring': { '0%': { transform: 'scale(1)', opacity: 0.45 }, '100%': { transform: 'scale(1.7)', opacity: 0 } } }} />
        )}
        <Fab aria-label={open ? 'Close chat' : 'Open chat'} onClick={() => setOpen((o) => !o)} sx={{ position: 'relative', background: brand.gradient, color: '#fff', boxShadow: '0 10px 28px rgba(43,75,255,.45)' }}>
          {open ? <Close /> : <ChatBubbleOutline />}
        </Fab>
      </Box>
    </>
  );
}