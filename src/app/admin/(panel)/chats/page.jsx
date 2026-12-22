'use client';
import { useEffect, useState } from 'react';
import { Box, Typography, Paper, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMore from '@mui/icons-material/ExpandMore';

export default function ChatsPage() {
  const [items, setItems] = useState(null);
  useEffect(() => { fetch('/api/admin/chats').then((r) => r.json()).then((d) => setItems(d.items || [])); }, []);
  return (
    <Box sx={{ maxWidth: 900 }}>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>Chat logs</Typography>
      {items === null && <Typography>Loading...</Typography>}
      {items?.length === 0 && <Paper sx={{ p: 4, textAlign: 'center', color: 'text.secondary' }}>No chats yet</Paper>}
      {items?.map((c) => (
        <Accordion key={c._id} disableGutters>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Box><Typography sx={{ fontWeight: 700 }}>{c.messages?.find((m) => m.role === 'user')?.content?.slice(0, 80) || 'Chat'}</Typography>
              <Typography variant="body2" color="text.secondary">{new Date(c.updatedAt).toLocaleString()} | {c.messages?.length} messages</Typography></Box>
          </AccordionSummary>
          <AccordionDetails>
            {c.messages?.map((m, i) => (
              <Typography key={i} sx={{ mb: 1, whiteSpace: 'pre-wrap', color: m.role === 'user' ? 'primary.main' : 'text.primary' }}>
                <b>{m.role === 'user' ? 'Visitor' : 'Assistant'}:</b> {m.content}
              </Typography>
            ))}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
