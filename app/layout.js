import './globals.css';

export const metadata = {
  title: 'DarkLine Security',
  description: 'Cybersecurity, OSINT und Privacy-Beratung für digitale Marken, professionelle Dienstleister und kleine Unternehmen.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
