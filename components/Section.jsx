export default function Section({ eyebrow, title, text, children }) {
  return (
    <section className="section">
      <div className="section-header">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {title ? <h2>{title}</h2> : null}
        {text ? <p className="section-copy">{text}</p> : null}
      </div>
      {children}
    </section>
  );
}
