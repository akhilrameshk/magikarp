import { Plus_Jakarta_Sans } from 'next/font/google';
import ThemeRegistry from '@/theme/ThemeRegistry';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(base),
  title: { default: 'Magikarp - Future Fabrication', template: '%s | Magikarp' },
  description: 'Magikarp turns digital designs into real objects through a connected, repeatable 3D-printing workflow.',
  openGraph: { title: 'Magikarp - Future Fabrication', description: 'Repeatability becomes the product.', images: ['/logo.png'], type: 'website' },
};
export const viewport = { themeColor: '#1A57A8', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
