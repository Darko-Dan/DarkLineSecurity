import Section from '@/components/Section';
import { getLocaleContent } from '@/lib/siteContent';

export default function FaqPage({ params }) {
  const localeContent = getLocaleContent(params.locale);

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{localeContent.pageLabels.faq}</p>
        <h1>{localeContent.pageLabels.faq}</h1>
        <p className="hero-copy">{localeContent.faqPageIntro}</p>
      </section>
      <Section>
        <div className="faq-list">
          {localeContent.faqs.map((item) => (
            <article key={item.question} className="faq-item">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
