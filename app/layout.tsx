import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { Analytics } from '@/components/analytics';
import { ChatWidget } from '@/components/chat-widget';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { JsonLd } from '@/components/json-ld';
import { business, siteUrl } from '@/lib/business';
import { flags } from '@/lib/flags';
import { serviceHref, services } from '@/lib/services';
import { businessJsonLd, websiteJsonLd } from '@/lib/structured-data';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', fallback: ['system-ui', 'sans-serif'] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: business.name,
  applicationName: business.name,
  formatDetection: { telephone: false },
  ...(flags.production ? {} : { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = { themeColor: '#163250' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 rounded bg-white px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <Header services={services.map((s) => ({ name: s.name, href: serviceHref(s.slug) }))} />
        <main id="main">{children}</main>
        <Footer />
        {flags.sarah && <ChatWidget />}
        <JsonLd data={businessJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <Analytics />
      </body>
    </html>
  );
}
