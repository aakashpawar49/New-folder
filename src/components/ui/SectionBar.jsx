// Reversed bar that opens a section, edge to edge. `range` is the span of reference codes it holds.
const SectionBar = ({ id, title, range }) => (
  <div className="on-ink bg-ink text-paper">
    <div className="wrap flex items-baseline justify-between gap-6 py-3">
      <h2 id={id} className="t-head text-[clamp(1.75rem,3.4vw,2.75rem)]">
        {title}
      </h2>
      {range ? <span className="t-code text-sm">{range}</span> : null}
    </div>
  </div>
);

export default SectionBar;
