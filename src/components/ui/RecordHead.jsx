// Head of a coded record (a role, a project): code, title and an optional note at the far end.
// It carries the highlighter sweep when a cross-reference lands on the record.
const RecordHead = ({ code, title, aside }) => (
  <header className="ref-sweep grid grid-cols-[2.75rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 border-b-2 border-ink pb-3 md:grid-cols-[3.25rem_minmax(0,1fr)_auto] md:gap-x-4">
    <span className="t-code">
      <span className="ref-code">{code}</span>
    </span>
    <h3 className="t-title text-[clamp(1.625rem,2.6vw,2.375rem)]">{title}</h3>
    {aside ? <p className="col-start-2 font-[650] md:col-start-3">{aside}</p> : null}
  </header>
);

export default RecordHead;
