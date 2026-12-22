'use client';
import { GridPanel } from './CardGrid';
import PhaseCard from '../common/PhaseCard';
import { phases } from '@/lib/content';

export default function PhasesGrid() {
  return (
    <GridPanel>
      {phases.map((p) => <PhaseCard key={p.n} phase={p} />)}
    </GridPanel>
  );
}