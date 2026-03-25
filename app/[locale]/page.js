import Link from 'next/link';
import CtaRow from '@/components/CtaRow';
import { CardGrid, BulletGrid } from '@/components/CardGrid';
import Section from '@/components/Section';
import { getLocaleContent, getServiceEntries } from '@/lib/siteContent';

export default function LocaleHomePage({ params }) {
  const locale = params.locale;
  const localeContent = getLocaleContent(locale);
  const services = getServiceEntries(locale);
  const serviceBase = locale === 'de' ? '/de/leistungen' : '/en/services';
  const audienceBase = locale === 'de' ? '/de/fuer-wen' : '/en/who-its-for';
  const faqHref = locale === 'de' ? '/de/faq' : '/en/faq';

  return (
    <>
      <section className="hero">
        <p className="eyebrow">{localeContent.hero.kicker}</p>
        <h1>{localeContent.hero.title}</h1>
        <p className="hero-copy">{localeContent.hero.text}</p>
        <CtaRow primary={localeContent.hero.primaryCta} secondary={localeContent.hero.secondaryCta} />
        <div className="trust-list">
          {localeContent.trust.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <Section title={localeContent.audiencesHeading} text={localeContent.audiencesIntro}>
        <CardGrid items={localeContent.audiences} basePath={audienceBase} ctaLabel={localeContent.pageLabels.details} />
      </Section>

      <Section title={localeContent.servicesHeading} text={localeContent.servicesIntro}>
        <CardGrid items={services} basePath={serviceBase} ctaLabel={localeContent.pageLabels.details} />
      </Section>

      <Section title={localeContent.risksHeading} text={localeContent.risksIntro}>
        <ul className="feature-list">
          {localeContent.risks.map((risk) => (
            <li key={risk}>{risk}</li>
          ))}
        </ul>
      </Section>

      <Section title={localeContent.processHeading}>
        <div className="timeline">
          {localeContent.process.map((step, index) => (
            <article key={step.title} className="timeline-item">
              <span className="timeline-step">0{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section title={localeContent.differentiatorsHeading}>
        <BulletGrid items={localeContent.differentiators} />
      </Section>

      <Section title={localeContent.faqTeaserHeading}>
        <div className="faq-list">
          {localeContent.faqs.map((item) => (
            <article key={item.question} className="faq-item">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
        <Link href={faqHref} className="inline-link">
          {localeContent.pageLabels.faq}
        </Link>
      </Section>

      <section className="cta-panel">
        <h2>{localeContent.closing.title}</h2>
        <p>{localeContent.closing.text}</p>
        <CtaRow primary={localeContent.closing.primaryCta} secondary={localeContent.closing.secondaryCta} />
      </section>
    </>
  );
}
