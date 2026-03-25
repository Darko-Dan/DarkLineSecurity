import CtaRow from '@/components/CtaRow';
import { CardGrid } from '@/components/CardGrid';
import Section from '@/components/Section';
import { getLocaleContent, getServiceEntries } from '@/lib/siteContent';

export default function ServicesPage({ params }) {
  const locale = params.locale;
  const localeContent = getLocaleContent(locale);
  const services = getServiceEntries(locale);
  const basePath = locale === 'de' ? '/de/leistungen' : '/en/services';
  const contactHref = locale === 'de' ? '/de/kontakt' : '/en/contact';

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{localeContent.pageLabels.services}</p>
        <h1>{localeContent.serviceIndex.title}</h1>
        <p className="hero-copy">{localeContent.serviceIndex.text}</p>
      </section>
      <Section title={localeContent.servicesHeading}>
        <CardGrid items={services} basePath={basePath} ctaLabel={localeContent.pageLabels.details} />
      </Section>
      <section className="cta-panel">
        <h2>{localeContent.serviceIndex.ctaTitle}</h2>
        <p>{localeContent.serviceIndex.ctaText}</p>
        <CtaRow
          primary={{ href: contactHref, label: localeContent.contact.primaryLabel }}
          secondary={{ href: contactHref, label: localeContent.contact.secondaryLabel }}
        />
      </section>
    </>
  );
}
