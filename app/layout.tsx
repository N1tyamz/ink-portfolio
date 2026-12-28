import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import { Caveat, DM_Sans, Instrument_Serif } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-caveat',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const description =
  'The Ink Portfolio of Nityam Jain — cybersecurity architect, applied AI builder and author. Written live, by hand, by a luxury fountain pen.';

export const metadata: Metadata = {
  title: 'Nityam Jain — The Ink Portfolio',
  description,
  generator: 'v0.app',
  authors: [{ name: 'Nityam Jain' }],
  keywords: [
    'Nityam Jain',
    'portfolio',
    'cybersecurity',
    'applied AI',
    'medical AI',
    'computer vision',
    'security labs',
    'author',
  ],
  openGraph: {
    title: 'Nityam Jain — The Ink Portfolio',
    description,
    type: 'website',
    siteName: 'The Ink Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nityam Jain — The Ink Portfolio',
    description,
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
};

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6f2e9',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${caveat.variable} ${dmSans.variable} bg-[#f6f2e9]`}
    >
      <body className="bg-[#f6f2e9] text-[#16161a] antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
