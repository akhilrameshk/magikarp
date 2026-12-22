'use client';
import { Typography, Card, CardContent } from '@mui/material';
import Grid from '@mui/material/Grid2';
import PageHero from '../common/PageHero';
import Section from '../common/Section';
import SectionHeading from '../common/SectionHeading';
import CTABand from '../common/CTABand';
import { values } from '@/lib/content';

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="ABOUT US" title="We make fabrication repeatable" subtitle="Magikarp is a Kerala-based 3D-printing startup building a connected path from digital design to a working object." />
      <Section maxWidth="md">
        <SectionHeading align="left" title="Our story" />
        <Typography sx={{ fontSize: '1.1rem', color: 'text.secondary', mb: 2 }}>
          We started with a simple frustration: a part that prints perfectly once often fails the next time. So we focus on the whole workflow - the stencil, the connection to the printer, the slicer and the checks - so results can be repeated.
        </Typography>
        <Typography sx={{ fontSize: '1.1rem', color: 'text.secondary' }}>
          We are open about where we are. Some phases of our roadmap are being built today; others are research or theory and are labelled that way.
        </Typography>
      </Section>
      <Section tint>
        <SectionHeading eyebrow="HOW WE WORK" title="What we stand for" />
        <Grid container spacing={3}>
          {values.map((v) => (
            <Grid key={v.title} size={{ xs: 12, md: 4 }}>
              <Card sx={{ height: '100%' }}><CardContent sx={{ p: 3.5 }}><Typography variant="h5" gutterBottom>{v.title}</Typography><Typography color="text.secondary">{v.text}</Typography></CardContent></Card>
            </Grid>
          ))}
        </Grid>
      </Section>
      <Section><CTABand title="Let's talk about your project" text="Prototype, part or workflow - we are happy to help." /></Section>
    </>
  );
}
