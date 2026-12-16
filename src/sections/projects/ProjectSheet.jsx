import { ArrowUpRight, Lock } from 'lucide-react';
import BlockDiagram from '@/components/ui/BlockDiagram';
import RecordHead from '@/components/ui/RecordHead';
import RichText from '@/components/ui/RichText';
import { getRepos, hasLiveLink } from '@/lib/projects';

const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-0.5 font-[650]">
    {children}
    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
  </a>
);

// Where the code lives: public links, or a note that the repositories are private.
export const ProjectSource = ({ project }) => {
  const repos = getRepos(project);

  if (project.privateRepos) {
    const parts = repos.length > 1 ? `: ${repos.map((repo) => repo.label).join(', ')}` : '';
    return (
      <span className="inline-flex items-baseline gap-1.5">
        <Lock aria-hidden="true" className="h-3.5 w-3.5 shrink-0 translate-y-0.5" />
        Private codebase{parts}
      </span>
    );
  }

  return (
    <span className="flex flex-wrap gap-x-4 gap-y-1">
      {repos.map((repo) => (
        <ExternalLink key={repo.href} href={repo.href}>
          {repo.label}
        </ExternalLink>
      ))}
      {hasLiveLink(project) ? <ExternalLink href={project.liveLink}>Live demo</ExternalLink> : null}
    </span>
  );
};

// One featured project: summary, numbered notes and stack on the left, its block diagram on the right.
const ProjectSheet = ({ project, figure }) => (
  <article id={project.code} className="ref-target">
    <RecordHead code={project.code} title={project.title} />
    <div className="grid gap-x-12 gap-y-8 pt-6 xl:grid-cols-[5fr_7fr]">
      <div className="max-w-[70ch] xl:max-w-none">
        <p className="max-w-[56ch] text-[1.0625rem] leading-[1.55]">{project.summary}</p>
        <ol className="mt-5 border-t border-rule">
          {project.details.map((detail, i) => (
            <li
              key={detail}
              className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-baseline gap-x-2 border-b border-rule py-2.5 text-[0.9375rem]"
            >
              <span className="t-code text-[0.8125rem] text-dim">{i + 1}</span>
              <span>
                <RichText text={detail} />
              </span>
            </li>
          ))}
        </ol>
        <dl className="mt-5 grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1.5 text-[0.9375rem]">
          <dt className="t-label text-dim">Stack</dt>
          <dd>{project.tech.join(', ')}</dd>
          <dt className="t-label text-dim">Source</dt>
          <dd>
            <ProjectSource project={project} />
          </dd>
        </dl>
      </div>
      <BlockDiagram diagram={project.diagram} figure={figure} title={project.title.split(' — ')[0]} />
    </div>
  </article>
);

export default ProjectSheet;
