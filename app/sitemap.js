const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

const routes = [
  '/',
  '/de',
  '/de/leistungen',
  '/de/leistungen/web-forensics-osint',
  '/de/leistungen/infosec-opsec',
  '/de/leistungen/anti-phishing-domain-security',
  '/de/leistungen/digital-footprint-privacy',
  '/de/leistungen/real-world-pentesting',
  '/de/fuer-wen',
  '/de/fuer-wen/creator-personal-brands',
  '/de/fuer-wen/kanzleien-beratungen',
  '/de/fuer-wen/kleine-online-unternehmen-agenturen',
  '/de/ueber',
  '/de/faq',
  '/de/kontakt',
  '/de/impressum',
  '/de/datenschutz',
  '/en',
  '/en/services',
  '/en/services/web-forensics-osint',
  '/en/services/infosec-opsec',
  '/en/services/anti-phishing-domain-security',
  '/en/services/digital-footprint-privacy',
  '/en/services/real-world-pentesting',
  '/en/who-its-for',
  '/en/who-its-for/creators-personal-brands',
  '/en/who-its-for/law-firms-professional-services',
  '/en/who-its-for/small-online-businesses-agencies',
  '/en/about',
  '/en/faq',
  '/en/contact',
];

export default function sitemap() {
  const now = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route.includes('/services/') || route.includes('/leistungen/') ? 'monthly' : 'weekly',
    priority: route === '/' || route === '/de' ? 1 : 0.7,
  }));
}
