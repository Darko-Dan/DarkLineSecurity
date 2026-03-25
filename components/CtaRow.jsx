import Link from 'next/link';

export default function CtaRow({ primary, secondary }) {
  return (
    <div className="cta-row">
      <Link href={primary.href} className="button">
        {primary.label}
      </Link>
      {secondary ? (
        <Link href={secondary.href} className="button button-secondary">
          {secondary.label}
        </Link>
      ) : null}
    </div>
  );
}
