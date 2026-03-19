import { notFound } from 'next/navigation';
import Section from '@/components/Section';
import { getLocaleContent } from '@/lib/siteContent';

export default function AudienceDetailPage({ params }) {
  const { locale, slug } = params;
  const localeContent = getLocaleContent(locale);
  const audience = localeContent.audiences.find((entry) => entry.slug === slug);

  if (!audience) {
    notFound();
  }

  const supporting = locale === 'de'
    ? [
        'Typische Risiken: Phishing, Täuschung, Datenexposition, operative Schwächen und unnötig sichtbare Angriffsflächen.',
        'Relevante Leistungen: Anti-Phishing & Domain Security, Web Forensics & OSINT, InfoSec & OpSec sowie Privacy-Maßnahmen.',
        'Ziel: Risiken frühzeitig sichtbar machen und priorisierte Maßnahmen ableiten.',
      ]
    : [
        'Typical risks include phishing, deception, data exposure, operational weaknesses and unnecessarily visible attack surfaces.',
        'Relevant services include Anti-Phishing & Domain Security, Web Forensics & OSINT, InfoSec & OpSec and privacy-focused measures.',
        'The goal is to surface risk early and derive prioritised next steps.',
      ];

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{localeContent.pageLabels.audiences}</p>
        <h1>{audience.title}</h1>
        <p className="hero-copy">{audience.text}</p>
      </section>
      <Section title={locale === 'de' ? 'Typischer Bedarf' : 'Typical needs'}>
        <ul className="feature-list">
          {supporting.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
