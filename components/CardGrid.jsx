import Link from 'next/link';

export function CardGrid({ items, basePath, ctaLabel }) {
  return (
    <div className="card-grid">
      {items.map((item) => (
        <article key={item.slug} className="card">
          <h3>{item.title}</h3>
          <p>{item.text ?? item.excerpt}</p>
          {basePath ? (
            <Link href={`${basePath}/${item.slug}`} className="card-link">
              {ctaLabel}
            </Link>
          ) : null}
        </article>
      ))}
    </div>
  );
}

export function BulletGrid({ items }) {
  return (
    <div className="bullet-grid">
      {items.map((item) => (
        <article key={item.title} className="card">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}
