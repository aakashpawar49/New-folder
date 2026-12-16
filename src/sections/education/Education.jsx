import profile from '@/data/profile';
import SectionBar from '@/components/ui/SectionBar';
import { codeRange } from '@/lib/codes';

const { education } = profile;

const Education = () => (
  <section id="education" aria-labelledby="education-title">
    <SectionBar id="education-title" title="Education" range={codeRange(education)} />
    <div className="wrap pt-8 pb-16">
      <table className="spec spec-stack">
        <thead>
          <tr>
            <th scope="col">Code</th>
            <th scope="col">Degree</th>
            <th scope="col">Institution</th>
            <th scope="col">Period</th>
          </tr>
        </thead>
        <tbody>
          {education.map((row) => (
            <tr key={row.code} id={row.code} className="ref-target">
              <td data-label="Code" className="t-code text-[0.9375rem] md:w-16">
                <span>
                  <span className="ref-code">{row.code}</span>
                </span>
              </td>
              <th scope="row" data-label="Degree">
                {row.degree}
              </th>
              <td data-label="Institution">{row.school}</td>
              <td data-label="Period" className="md:whitespace-nowrap">
                {row.period}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default Education;
