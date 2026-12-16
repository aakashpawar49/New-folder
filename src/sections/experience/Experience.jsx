import profile from '@/data/profile';
import RecordHead from '@/components/ui/RecordHead';
import RichText from '@/components/ui/RichText';
import SectionBar from '@/components/ui/SectionBar';
import { codeRange } from '@/lib/codes';

const { experience } = profile;

const Experience = () => (
  <section id="experience" aria-labelledby="experience-title">
    <SectionBar id="experience-title" title="Experience" range={codeRange(experience)} />
    <div className="wrap grid gap-14 pt-10 pb-16">
      {experience.map((job) => (
        <article key={job.code} id={job.code} className="ref-target">
          <RecordHead code={job.code} title={`${job.role}, ${job.company}`} aside={job.period} />
          <div className="grid gap-x-12 gap-y-6 pt-6 xl:grid-cols-[5fr_7fr]">
            <p className="max-w-[56ch] text-[1.0625rem] leading-[1.55]">{job.summary}</p>
            <table className="spec spec-stack">
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Work</th>
                  <th scope="col">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {job.rows.map((row) => (
                  <tr key={row.area}>
                    <th scope="row" data-label="Area">
                      {row.area}
                    </th>
                    <td data-label="Work">{row.work}</td>
                    <td data-label="Outcome">
                      <span>
                        <RichText text={row.outcome} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
