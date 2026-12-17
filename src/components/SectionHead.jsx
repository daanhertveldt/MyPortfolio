// The heading of a homepage section. It sits in the left column on wide screens.
export default function SectionHead({ id, title, note, children }) {
  return (
    <header className="section-head">
      <h2 id={id}>{title}</h2>
      {note && <p className="section-note">{note}</p>}
      {children}
    </header>
  );
}
