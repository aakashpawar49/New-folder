// Functional block diagram drawn from a project's `diagram` data: tiers read left to right, joined by
// arrows; a tier with several nodes hangs them off a bus. The dashed frame is what the system runs on.
const BlockDiagram = ({ diagram, figure, title }) => (
  <figure>
    <div className={diagram.boundary ? 'diagram-frame' : ''}>
      <ol className="diagram-tiers" style={{ '--tiers': diagram.tiers.length }}>
        {diagram.tiers.map((tier, i) => (
          <li key={tier.label} className="diagram-tier" style={{ '--col': i + 1 }}>
            <span className="diagram-tier-label t-label">{tier.label}</span>
            <ul className="diagram-nodes" data-multi={tier.nodes.length > 1 ? '' : undefined}>
              {tier.nodes.map((node) => (
                <li key={node.name} className="diagram-node">
                  <b>{node.name}</b>
                  <span>{node.note}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      {diagram.boundary ? <p className="diagram-boundary t-label">{diagram.boundary}</p> : null}
    </div>
    <figcaption className="mt-5 text-[0.8125rem] text-dim">
      Figure {figure}. Functional block diagram, {title}.
    </figcaption>
  </figure>
);

export default BlockDiagram;
