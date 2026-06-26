import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import F1Link from '@/components/F1Link';
import SiteBackground from '@/components/SiteBackground';

export const metadata: Metadata = {
  title: 'Slipstream — F1 Data Intelligence',
  description:
    'An exploratory Formula 1 analytics platform: cross-validated championship predictions, pit & lap analysis, constructor and driver intelligence, race-by-race trends, historical records, Tableau dashboards and circuit intel across 2018–2024.',
  icons: { icon: '/img/logo.jpg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SiteBackground />
        <Nav />
        <main>{children}</main>
        <F1Link />
        <Footer />
      </body>
    </html>
  );
}
