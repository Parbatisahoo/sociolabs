import './globals.css';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import HideOnAdmin from '@/components/HideOnAdmin';
import Analytics from '@/components/Analytics';
import { SITE_URL, IS_STAGING } from '@/lib/site';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Home - SocioLabs',
  description:
    'We help brands grow through data-driven digital strategies that build trust and visibility. Socio Labs turns creativity into measurable ROAS and long-term brand strength.',
  robots: IS_STAGING ? { index: false, follow: false } : undefined,
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    other: {
      'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION || [],
      'facebook-domain-verification': process.env.NEXT_PUBLIC_FB_VERIFICATION || [],
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${jakarta.className} antialiased`}>
        <HideOnAdmin><Header /></HideOnAdmin>
        <main>{children}</main>
        <HideOnAdmin><Footer /></HideOnAdmin>
        <HideOnAdmin><ChatWidget /></HideOnAdmin>
        <HideOnAdmin><Analytics /></HideOnAdmin>
      </body>
    </html>
  );
}