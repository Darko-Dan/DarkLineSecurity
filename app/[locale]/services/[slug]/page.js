import { notFound } from 'next/navigation';
import CtaRow from '@/components/CtaRow';
import Section from '@/components/Section';
import { getLocaleContent, serviceDetails } from '@/lib/siteContent';

export default function ServiceDetailPage({ params }) {
  const { locale, slug } = params;
  const localeContent = getLocaleContent(locale);
  const detail = serviceDetails[locale]?.[slug];

  if (!detail) {
    notFound();
  }

  const contactHref = locale === 'de' ? '/de/kontakt' : '/en/contact';

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{localeContent.pageLabels.services}</p>
        <h1>{detail.title}</h1>
        <p className="hero-copy">{detail.intro}</p>
        <CtaRow primary={{ href: contactHref, label: detail.cta }} secondary={{ href: contactHref, label: localeContent.contact.primaryLabel }} />
      </section>

      <Section title={detail.sectionTitle}>
        <ul className="feature-list">
          {detail.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={detail.useCasesTitle}>
        <ul className="feature-list">
          {detail.useCases.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={detail.audienceTitle}>
        <ul className="feature-list">
          {detail.audience.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={detail.deliverablesTitle}>
        <ul className="feature-list">
          {detail.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      {detail.riskSignals?.length ? (
        <Section title={locale === 'de' ? 'Frühe Warnsignale' : 'Early warning signals'}>
          <ul className="feature-list">
            {detail.riskSignals.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section title={locale === 'de' ? 'Ablauf' : 'Process'}>
        <div className="timeline compact">
          {detail.process.map((item, index) => (
            <article key={item} className="timeline-item">
              <span className="timeline-step">0{index + 1}</span>
              <div>
                <p>{item}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <section className="cta-panel">
        <h2>{detail.closingTitle}</h2>
        <p>{detail.closingText}</p>
        <CtaRow primary={{ href: contactHref, label: localeContent.contact.primaryLabel }} secondary={{ href: contactHref, label: localeContent.contact.secondaryLabel }} />
      </section>

      {detail.faq?.length ? (
        <Section title={locale === 'de' ? 'Häufige Fragen zu dieser Leistung' : 'Frequently asked questions for this service'}>
          <div className="faq-list">
            {detail.faq.map((entry) => (
              <article key={entry.question} className="faq-item">
                <h3>{entry.question}</h3>
                <p>{entry.answer}</p>
              </article>
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
