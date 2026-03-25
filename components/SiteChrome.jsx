import Link from 'next/link';
import { navigation } from '@/lib/siteContent';

export default function SiteChrome({ locale, children }) {
  const nav = navigation[locale] ?? navigation.de;

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link href={`/${locale}`} className="brand">
            {nav.brand}
          </Link>
          <nav className="nav">
            {nav.links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link href={nav.switchHref} className="lang-switch">
              {nav.switchLabel}
            </Link>
            <Link href={nav.cta.href} className="button button-small">
              {nav.cta.label}
            </Link>
          </div>
        </div>
      </header>
      <main className="container">{children}</main>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <p className="brand footer-brand">{nav.brand}</p>
            <p className="muted">Cybersecurity, OSINT & Privacy</p>
          </div>
          <div>
            <p className="footer-title">Navigation</p>
            <div className="footer-links">
              {nav.links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="footer-title">Actions</p>
            <div className="footer-links">
              <Link href={nav.cta.href}>{nav.cta.label}</Link>
              <Link href={nav.switchHref}>{nav.switchLabel}</Link>
              {nav.legal.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
