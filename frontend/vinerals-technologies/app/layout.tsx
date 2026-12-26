import type { Metadata } from "next";
import { Cormorant_Garamond, Spectral, DM_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import DocumentLanguage from "@/components/ui/DocumentLanguage";
import MotionPreference from "@/components/ui/MotionPreference";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  preload: true,
  adjustFontFallback: true,
});

const spectral = Spectral({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  preload: true,
  adjustFontFallback: true,
});

const dmMono = DM_Mono({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  weight: ['400', '500'],
  variable: '--font-mono',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://vineralstechnologies.com'),
  title: {
    default: 'Vinerals Technologies | Custom Software and AI for Small Businesses',
    template: '%s | Vinerals Technologies'
  },
  description: 'Custom software and AI tools for small and mid-sized businesses. Senior developers, no minimum price, and you own the code once it is paid for. A solidarity cooperative in Montréal.',
  keywords: [
    'custom software montreal',
    'software development montreal',
    'ai integration sme',
    'custom software quebec',
    'solidarity cooperative software',
    'senior software developers montreal',
  ],
  authors: [{ name: 'Vinerals Technologies' }],
  creator: 'Vinerals Technologies',
  publisher: 'Vinerals Technologies',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    alternateLocale: 'fr_CA',
    url: 'https://vineralstechnologies.com',
    siteName: 'Vinerals Technologies',
    title: 'Vinerals Technologies | Custom Software and AI for Small Businesses',
    description: 'Software that fits your business, and belongs to it. Senior developers, no minimum price, and you own the code once it is paid for.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Vinerals Technologies. Software that fits your business, and belongs to it.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vinerals Technologies | Custom Software and AI for Small Businesses',
    description: 'Software that fits your business, and belongs to it. Senior developers, no minimum price, and you own the code once it is paid for.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${spectral.variable} ${dmMono.variable}`}>
      <body className="antialiased">
        <DocumentLanguage />
        <MotionPreference>{children}</MotionPreference>
        <Analytics />
      </body>
    </html>
  );
}
