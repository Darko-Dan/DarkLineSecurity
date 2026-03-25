import { CardGrid } from '@/components/CardGrid';
import Section from '@/components/Section';
import { getLocaleContent } from '@/lib/siteContent';

export default function AudienceIndexPage({ params }) {
  const locale = params.locale;
  const localeContent = getLocaleContent(locale);
  const basePath = locale === 'de' ? '/de/fuer-wen' : '/en/who-its-for';

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{localeContent.pageLabels.audiences}</p>
        <h1>{localeContent.audienceIndex.title}</h1>
        <p className="hero-copy">{localeContent.audienceIndex.text}</p>
      </section>
      <Section title={localeContent.audiencesHeading} text={localeContent.audiencesIntro}>
        <CardGrid items={localeContent.audiences} basePath={basePath} ctaLabel={localeContent.pageLabels.details} />
      </Section>
    </>
  );
}
