'use client';
import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Box, Typography, TextField, ToggleButtonGroup, ToggleButton, Button, Table, TableHead, TableRow, TableCell, TableBody, Paper, Pagination, Stack, TableContainer } from '@mui/material';
import Download from '@mui/icons-material/Download';
import StatusChip from '@/components/admin/StatusChip';

export default function EnquiriesPage() {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ items: [], pages: 1, counts: {} });
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const p = new URLSearchParams({ page, ...(q && { q }), ...(status && { status }) });
    const r = await fetch(`/api/admin/enquiries?${p}`);
    if (r.status === 401) { window.location.href = '/admin/login'; return; }
    setData(await r.json()); setLoading(false);
  }, [q, status, page]);

  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);

  const c = data.counts || {};
  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2} sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>Enquiries</Typography>
        <Button startIcon={<Download />} variant="outlined" href="/api/admin/enquiries/export">Export CSV</Button>
      </Stack>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <TextField size="small" label="Search name, email, message" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} sx={{ minWidth: 260 }} />
        <ToggleButtonGroup size="small" exclusive value={status} onChange={(_, v) => { setStatus(v ?? ''); setPage(1); }} sx={{ flexWrap: 'wrap' }}>
          <ToggleButton value="">All</ToggleButton>
          <ToggleButton value="new">New ({c.new || 0})</ToggleButton>
          <ToggleButton value="in_progress">In progress ({c.in_progress || 0})</ToggleButton>
          <ToggleButton value="closed">Closed ({c.closed || 0})</ToggleButton>
        </ToggleButtonGroup>
      </Stack>
      <Paper>
        <TableContainer>
          <Table size="medium">
            <TableHead><TableRow><TableCell>Date</TableCell><TableCell>Name</TableCell><TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Email</TableCell><TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Type</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
            <TableBody>
              {data.items.map((e) => (
                <TableRow key={e._id} hover component={Link} href={`/admin/enquiries/${e._id}`} sx={{ textDecoration: 'none', cursor: 'pointer', display: 'table-row' }}>
                  <TableCell>{new Date(e.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>{e.name}</TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{e.email}</TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{e.projectType || '-'}</TableCell>
                  <TableCell><StatusChip status={e.status} /></TableCell>
                </TableRow>
              ))}
              {!loading && !data.items.length && <TableRow><TableCell colSpan={5} align="center" sx={{ py: 6, color: 'text.secondary' }}>No enquiries found</TableCell></TableRow>}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <Stack alignItems="center" sx={{ mt: 3 }}><Pagination count={data.pages} page={page} onChange={(_, v) => setPage(v)} /></Stack>
    </Box>
  );
}
