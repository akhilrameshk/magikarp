'use client';
import PageHero from '../common/PageHero';
import Section from '../common/Section';
import SectionHeading from '../common/SectionHeading';
import CardGrid from '../home/CardGrid';
import CTABand from '../common/CTABand';
import { services } from '@/lib/content';

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="SERVICES" title="What we can make for you" subtitle="From a single prototype to repeatable small batches." />
      <Section><SectionHeading title="Our services" subtitle="Tell us what you need and we will recommend the simplest way to get it made." /><CardGrid items={services} /></Section>
      <Section><CTABand title="Need a quote?" text="Share your idea or file and we will get back to you." /></Section>
    </>
  );
}
