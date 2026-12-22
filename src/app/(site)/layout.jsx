import SiteShell from '@/components/layout/SiteShell';
import { getSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic'; // settings come from the database

export default async function SiteLayout({ children }) {
  const site = await getSettings();
  const safe = JSON.parse(JSON.stringify(site));
  return <SiteShell site={safe}>{children}</SiteShell>;
}
