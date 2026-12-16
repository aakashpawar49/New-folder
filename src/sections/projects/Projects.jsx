import projectsData from '@/data/projects';
import SectionBar from '@/components/ui/SectionBar';
import ProjectSheet, { ProjectSource } from '@/sections/projects/ProjectSheet';
import { codeRange } from '@/lib/codes';

const featured = projectsData.filter((project) => project.isMajor);
const others = projectsData.filter((project) => !project.isMajor);
// Figure 1 is the performance plot on the front page; block diagrams continue from 2.
const FIRST_DIAGRAM = 2;

const Projects = () => (
  <section id="projects" aria-labelledby="projects-title">
    <SectionBar id="projects-title" title="Projects" range={codeRange(projectsData)} />
    <div className="wrap pt-10 pb-16">
      <div className="grid gap-14">
        {featured.map((project, i) => (
          <ProjectSheet key={project.id} project={project} figure={FIRST_DIAGRAM + i} />
        ))}
      </div>

      {others.length ? (
        <div className="mt-16">
          <h3 className="t-head text-2xl">Other projects</h3>
          <table className="spec spec-stack mt-3">
            <thead>
              <tr>
                <th scope="col">Code</th>
                <th scope="col">Project</th>
                <th scope="col">Description</th>
                <th scope="col">Stack</th>
                <th scope="col">Links</th>
              </tr>
            </thead>
            <tbody>
              {others.map((project) => (
                <tr key={project.id} id={project.code} className="ref-target">
                  <td data-label="Code" className="t-code text-[0.9375rem]">
                    <span>
                      <span className="ref-code">{project.code}</span>
                    </span>
                  </td>
                  <th scope="row" data-label="Project" className="md:w-[16%]">
                    {project.title}
                  </th>
                  <td data-label="Description" className="md:w-[38%]">
                    {project.summary}
                  </td>
                  <td data-label="Stack" className="text-[0.9375rem]">
                    {project.tech.join(', ')}
                  </td>
                  <td data-label="Links" className="text-[0.9375rem] md:whitespace-nowrap">
                    <ProjectSource project={project} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  </section>
);

export default Projects;
