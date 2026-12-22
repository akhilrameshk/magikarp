'use client';
import { Box, Typography, Stack } from '@mui/material';
import HomeHero from '../home/HomeHero';
import Section from '../common/Section';
import SectionHeading from '../common/SectionHeading';
import PhasesGrid from '../home/PhasesGrid';
import CardGrid from '../home/CardGrid';
import CTABand from '../common/CTABand';
import GradientButton from '../common/GradientButton';
import { services, principle } from '@/lib/content';

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Section>
        <SectionHeading eyebrow="THE PRINCIPLE" title={principle} subtitle="Anyone can print one good part. We build the workflow that makes the next one identical." />
        <PhasesGrid />
        <Stack alignItems="center" sx={{ mt: 5 }}><GradientButton href="/vision">See the full roadmap</GradientButton></Stack>
      </Section>
      <Section tint>
        <SectionHeading eyebrow="WHAT WE DO" title="Made simple, made repeatable" />
        <CardGrid items={services.slice(0, 3)} />
      </Section>
      <Box sx={{ pt: { xs: 7, md: 10 } }}><CTABand /></Box>
    </>
  );
}
