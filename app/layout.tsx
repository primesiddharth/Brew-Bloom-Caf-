import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Navbar from '@/components/site/navbar';
import Footer from '@/components/site/footer';
import FloatingActions from '@/components/site/floating-actions';
import PageTransition from '@/components/site/page-transition';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://brewandbloom.cafe'),
  title: {
    default: 'Brew & Bloom Cafe | Premium Artisan Coffee in Banjara Hills, Hyderabad',
    template: '%s | Brew & Bloom Cafe',
  },
  description:
    'A premium artisan cafe in Banjara Hills, Hyderabad serving single-origin coffee, handcrafted espresso, fresh bakery, all-day breakfast, and live music nights. Visit Brew & Bloom Cafe for a luxurious coffee experience.',
  keywords: [
    'cafe in Hyderabad',
    'Banjara Hills cafe',
    'artisan coffee Hyderabad',
    'best cafe Banjara Hills',
    'coffee shop Hyderabad',
    'Brew and Bloom',
    'live music cafe',
    'breakfast Hyderabad',
  ],
  authors: [{ name: 'Brew & Bloom Cafe' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    title: 'Brew & Bloom Cafe | Premium Artisan Coffee in Banjara Hills, Hyderabad',
    description:
      'A premium artisan cafe in Banjara Hills, Hyderabad serving single-origin coffee, fresh bakery, all-day breakfast, and live music nights.',
    siteName: 'Brew & Bloom Cafe',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brew & Bloom Cafe | Premium Artisan Coffee in Hyderabad',
    description:
      'A premium artisan cafe in Banjara Hills, Hyderabad serving single-origin coffee, fresh bakery, all-day breakfast, and live music nights.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <PageTransition>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
        </PageTransition>
      </body>
    </html>
  );
}
