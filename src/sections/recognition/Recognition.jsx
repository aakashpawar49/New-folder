import { achievements, certifications } from '@/data/achievements';
import SectionBar from '@/components/ui/SectionBar';
import { codeRange } from '@/lib/codes';

const CodeCell = ({ code }) => (
  <td data-label="Code" className="t-code text-[0.9375rem] md:w-14">
    <span>
      <span className="ref-code">{code}</span>
    </span>
  </td>
);

const Recognition = () => (
  <section id="recognition" aria-labelledby="recognition-title">
    <SectionBar
      id="recognition-title"
      title="Recognition"
      range={codeRange([...achievements, ...certifications])}
    />
    <div className="wrap grid gap-x-12 gap-y-12 pt-8 pb-16 lg:grid-cols-2">
      <div>
        <h3 className="t-head text-2xl">Hackathons</h3>
        <table className="spec spec-stack mt-3">
          <thead>
            <tr>
              <th scope="col">Code</th>
              <th scope="col">Event</th>
              <th scope="col">Result</th>
              <th scope="col">Year</th>
            </tr>
          </thead>
          <tbody>
            {achievements.map((row) => (
              <tr key={row.code} id={row.code} className="ref-target">
                <CodeCell code={row.code} />
                <th scope="row" data-label="Event">
                  <span>
                    {row.event}
                    <span className="mt-1 block text-[0.9375rem] font-normal text-dim">{row.note}</span>
                  </span>
                </th>
                <td data-label="Result" className="md:whitespace-nowrap">
                  <span>
                    <mark>{row.result}</mark>
                  </span>
                </td>
                <td data-label="Year">{row.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h3 className="t-head text-2xl">Certifications</h3>
        <table className="spec spec-stack mt-3">
          <thead>
            <tr>
              <th scope="col">Code</th>
              <th scope="col">Certification</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            {certifications.map((row) => (
              <tr key={row.code} id={row.code} className="ref-target">
                <CodeCell code={row.code} />
                <th scope="row" data-label="Title">
                  {row.title}
                </th>
                <td data-label="Details">{row.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

export default Recognition;
