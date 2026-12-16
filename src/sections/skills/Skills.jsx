import skills from '@/data/skills';
import SectionBar from '@/components/ui/SectionBar';
import { codeRange } from '@/lib/codes';

const Skills = () => (
  <section id="skills" aria-labelledby="skills-title">
    <SectionBar id="skills-title" title="Skills" range={codeRange(skills)} />
    <div className="wrap pt-8 pb-16">
      <table className="spec spec-stack">
        <thead>
          <tr>
            <th scope="col">Code</th>
            <th scope="col">Group</th>
            <th scope="col">Tools and practices</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((row) => (
            <tr key={row.code} id={row.code} className="ref-target">
              <td data-label="Code" className="t-code text-[0.9375rem] md:w-16">
                <span>
                  <span className="ref-code">{row.code}</span>
                </span>
              </td>
              <th scope="row" data-label="Group" className="md:w-[24%]">
                {row.group}
              </th>
              <td data-label="Tools">{row.items.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default Skills;
