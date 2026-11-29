export function SectionHeading({ number, eyebrow, title, note }: { number: string; eyebrow: string; title: string; note?: string }) {
  return <div className="section-heading"><span className="section-number">{number}</span><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{note && <p className="section-note">{note}</p>}</div></div>;
}
