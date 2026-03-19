import { notFound } from 'next/navigation';
import SiteChrome from '@/components/SiteChrome';
import { getLocaleContent, locales } from '@/lib/siteContent';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export function generateMetadata({ params }) {
  const locale = params.locale;
  if (!locales.includes(locale)) {
    return {};
  }
  const localeContent = getLocaleContent(locale);
  return localeContent.meta;
}

export default function LocaleLayout({ children, params }) {
  const locale = params.locale;
  if (!locales.includes(locale)) {
    notFound();
  }

  return <SiteChrome locale={locale}>{children}</SiteChrome>;
}
