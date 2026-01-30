import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aurea — Votre Compagnon Astrologique',
  description: 'Découvrez vos transits personnels, suivez les cycles lunaires et explorez votre thème natal.',
  manifest: '/manifest.json',
  keywords: ['astrologie', 'thème natal', 'horoscope', 'personnalisé', 'bien-être', 'transits', 'lune'],
  authors: [{ name: 'Aurea' }],
  openGraph: {
    title: 'Aurea — Votre Compagnon Astrologique',
    description: 'Découvrez vos transits personnels, suivez les cycles lunaires et explorez votre thème natal.',
    type: 'website',
    locale: 'fr_FR',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Aurea',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#F5F2EB',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        {/* Apple PWA */}
        <link rel="apple-touch-icon" href="/icons/icon-192.svg" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        
        {/* Favicon */}
        <link rel="icon" href="/icons/icon-192.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
