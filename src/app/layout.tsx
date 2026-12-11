import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE_URL = 'https://custom-desk-3d.vercel.app';
const TITLE = 'DeskStudio - 3D Custom Desk Configurator';
const DESCRIPTION =
  'Design your own desk in 3D: choose size, height, wood or laminate tabletop, leg style, frame finish, RGB backlight and accessories, and see the price update in real time.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | DeskStudio',
  },
  description: DESCRIPTION,
  applicationName: 'DeskStudio',
  keywords: [
    '3D desk configurator',
    'custom desk',
    'standing desk',
    'desk builder',
    'product configurator',
    'React Three Fiber',
    'Next.js',
  ],
  authors: [{ name: 'Yuliia Khalakhan', url: 'https://yuliia-khalakhan.netlify.app' }],
  creator: 'Yuliia Khalakhan',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'DeskStudio',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'DeskStudio',
  url: SITE_URL,
  description: DESCRIPTION,
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Any (modern web browser with WebGL)',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: 'Yuliia Khalakhan', url: 'https://yuliia-khalakhan.netlify.app' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="w-full bg-neutral-950 text-neutral-100 lg:h-full lg:overflow-hidden" suppressHydrationWarning>
        <a
          href="#configurator"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-emerald-500 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-neutral-950"
        >
          Skip to desk options
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
