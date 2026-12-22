'use client';
import { Card, CardContent, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import PageHero from '../common/PageHero';
import Section from '../common/Section';
import QuoteForm from '../contact/QuoteForm';
import ContactInfo from '../contact/ContactInfo';

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="CONTACT US" title="Request a quote" subtitle="Send the details and we will reply by email or WhatsApp." />
      <Section sx={{ mt: { md: -6 } }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Card><CardContent sx={{ p: { xs: 3, md: 5 } }}><Typography variant="h5" sx={{ mb: 3 }}>Tell us about your project</Typography><QuoteForm /></CardContent></Card>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}><ContactInfo /></Grid>
        </Grid>
      </Section>
    </>
  );
}
