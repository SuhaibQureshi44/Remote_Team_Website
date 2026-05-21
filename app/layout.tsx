import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://remoteteams.com'),
  title: {
    default: 'Remote Teams | Elite Remote Engineers & Global Compliance Frameworks',
    template: '%s | Remote Teams'
  },
  description: 'Scale your engineering velocity instantly. Remote Teams maps elite dedicated developers into your active production sprints with zero compliance, legal, or payroll liabilities.',
  keywords: [
    'Remote Software Engineers',
    'Hire Dedicated Developers',
    'Global Payroll Compliance',
    'Offshore Engineering Teams',
    'Tech Staff Augmentation',
    'Remote Team Solutions',
    'Dedicated Software Teams',
    'Hire React Developers Pakistan'
  ],
  authors: [{ name: 'Remote Teams International' }],
  creator: 'Remote Teams Solutions',
  publisher: 'Remote Teams',

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://remoteteams.com',
    title: 'Remote Teams | Elite Remote Engineers & Global Compliance',
    description: 'Bypass the operational bottlenecks of traditional outsourcing. Secure native git/slack flow from hour one with fully vetted technical specialists.',
    siteName: 'Remote Teams',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Remote Teams Enterprise Frameworks'
      }
    ]
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Remote Teams | Elite Remote Engineers',
    description: 'Autonomous technical ecosystems matched to your production architecture precisely.',
    images: ['/og-image.jpg']
  },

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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        suppressHydrationWarning={true}
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative min-h-screen`}
      >
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}