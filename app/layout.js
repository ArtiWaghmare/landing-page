import { Inter } from 'next/font/google';
import './globals.css';
import { DEFAULT_LOCALE, getContent } from '@/content';
import { LanguageProvider } from '@/context/LanguageProvider';

// Self-hosted by Next at build time — one preloaded woff2, no third-party
// request on the critical path, and `swap` so text paints immediately.
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const base = getContent(DEFAULT_LOCALE);

export const metadata = {
  title: base.meta.title,
  description: base.meta.description,
  metadataBase: new URL('https://jobzshala-landing.vercel.app'),
  openGraph: {
    title: base.meta.title,
    description: base.meta.description,
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#2b4eff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang={DEFAULT_LOCALE} className={inter.variable}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
