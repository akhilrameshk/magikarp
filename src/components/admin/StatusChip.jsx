'use client';
import { Chip } from '@mui/material';

export const STATUS = {
  new: { label: 'New', color: 'info' },
  in_progress: { label: 'In progress', color: 'warning' },
  closed: { label: 'Closed', color: 'success' },
};
export default function StatusChip({ status }) {
  const s = STATUS[status] || STATUS.new;
  return <Chip size="small" label={s.label} color={s.color} variant="outlined" />;
}
