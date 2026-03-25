import CtaRow from '@/components/CtaRow';
import Section from '@/components/Section';
import { getLocaleContent } from '@/lib/siteContent';

export default function ContactPage({ params }) {
  const localeContent = getLocaleContent(params.locale);

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{localeContent.pageLabels.contact}</p>
        <h1>{localeContent.contact.title}</h1>
        <p className="hero-copy">{localeContent.contact.text}</p>
        <CtaRow
          primary={{ href: 'mailto:hello@darkline-security.example', label: localeContent.contact.primaryLabel }}
          secondary={{ href: 'mailto:hello@darkline-security.example?subject=Security%20Check', label: localeContent.contact.secondaryLabel }}
        />
      </section>
      <Section title={params.locale === 'de' ? 'Was Sie erwarten können' : 'What to expect'}>
        <ul className="feature-list">
          {localeContent.contact.points.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
