import { notFound } from 'next/navigation';
import { getLocaleContent } from '@/lib/siteContent';

export default function ImpressumPage({ params }) {
  if (params.locale !== 'de') {
    notFound();
  }
  const legal = getLocaleContent('de').legal.impressum;
  return (
    <section className="page-hero">
      <p className="eyebrow">{legal.title}</p>
      <h1>{legal.title}</h1>
      <p className="hero-copy">{legal.body}</p>
    </section>
  );
}
