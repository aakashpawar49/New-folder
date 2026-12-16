// Cross-reference to a coded record elsewhere on the sheet, e.g. <XRef code="P2" />.
// The record with that id is marked by a highlighter sweep when the link is followed (see .ref-target).
const XRef = ({ code }) => (
  <a href={`#${code}`} className="xref">
    <span className="sr-only">See </span>
    {code}
  </a>
);

export default XRef;
