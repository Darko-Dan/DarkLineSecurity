import './globals.css';

const siteName = 'DarkLine Security';
const siteDescription =
  'Cybersecurity, OSINT und Privacy-Beratung für digitale Marken, professionelle Dienstleister und kleine Unternehmen.';
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${siteName} | Cybersecurity, OSINT & Privacy`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName,
    title: `${siteName} | Cybersecurity, OSINT & Privacy`,
    description: siteDescription,
    url: '/',
    locale: 'de_DE',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} | Cybersecurity, OSINT & Privacy`,
    description: siteDescription,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
