'use client';
import PageHero from '../common/PageHero';
import Section from '../common/Section';
import SectionHeading from '../common/SectionHeading';
import PhasesGrid from '../home/PhasesGrid';
import CTABand from '../common/CTABand';
import { Typography, Alert } from '@mui/material';

export default function VisionPage() {
  return (
    <>
      <PageHero eyebrow="VISION" title="Six phases, one widening gap" subtitle="From a printed stencil to ideas at the edge of science - and we are clear about which is which." />
      <Section>
        <SectionHeading title="The roadmap" subtitle="Phases 1-4 are practical engineering. Phases 5 and 6 are research and theory." />
        <PhasesGrid />
        <Alert severity="info" sx={{ mt: 5, borderRadius: 3 }}>
          <Typography>Phase 5 (Living) is research only and Phase 6 (Tipler Sphere) is theory only. We do not offer organ printing, bioprinting or time travel.</Typography>
        </Alert>
      </Section>
      <Section><CTABand title="Interested in what we are building?" text="Talk to us about pilots, schools and labs." /></Section>
    </>
  );
}
