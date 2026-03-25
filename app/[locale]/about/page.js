import Section from '@/components/Section';
import { getLocaleContent } from '@/lib/siteContent';

export default function AboutPage({ params }) {
  const localeContent = getLocaleContent(params.locale);

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{localeContent.pageLabels.about}</p>
        <h1>{localeContent.about.title}</h1>
        <p className="hero-copy">{localeContent.about.text}</p>
      </section>
      <Section title={params.locale === 'de' ? 'Arbeitsweise' : 'How I work'}>
        <ul className="feature-list">
          <li>{params.locale === 'de' ? 'Fokus auf reale Bedrohungen statt allgemeiner Sicherheitsfloskeln.' : 'Focus on real threats rather than generic security language.'}</li>
          <li>{params.locale === 'de' ? 'Verständliche Ergebnisse für Entscheidungsträger ohne Security-Team.' : 'Clear outcomes for decision-makers without an internal security team.'}</li>
          <li>{params.locale === 'de' ? 'Diskrete Zusammenarbeit bei reputationskritischen oder sensiblen Themen.' : 'Discreet collaboration for sensitive or reputation-critical matters.'}</li>
        </ul>
      </Section>
    </>
  );
}
