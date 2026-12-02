import './globals.css';
import { Inter, Space_Grotesk } from 'next/font/google';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import { safeHttpUrl, siteUrl, structuredData } from '../lib/site';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space',
  display: 'swap',
});

const description =
  'Logos Nova helps leaders turn pilots into working systems for planning, close, and reporting. A one-person Austin practice.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'AI that holds up in finance and operations | Logos Nova',
    template: '%s | Logos Nova',
  },
  description,
  applicationName: 'Logos Nova',
  authors: [{ name: 'Danjerr Presson', url: siteUrl }],
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Logos Nova',
    title: 'AI that holds up in finance and operations | Logos Nova',
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI that holds up in finance and operations | Logos Nova',
    description,
  },
};

export const viewport = {
  themeColor: '#080e1a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const linkedin = safeHttpUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL);
  const jsonLd = structuredData(linkedin);

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-navy">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <NavBar />
        <main id="main" className="pt-16">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
