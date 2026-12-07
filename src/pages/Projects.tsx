import { Link, useSearchParams } from 'react-router';
import { Halo } from '../components/layout/Halo';
import { ClosingCta } from '../components/ui/ClosingCta';
import { Tags } from '../components/ui/Tags';
import { ProjectVisual } from '../components/visuals/ProjectVisual';
import { projectPath, projects, projectsPage, seo, ui } from '../data/content';
import type { FilterId, Project } from '../data/types';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './Projects.module.css';

const PARAM = 'filtre';

function readFilter(value: string | null): FilterId {
  return projectsPage.filters.find((f) => f.id === value)?.id ?? 'tous';
}

export function Projects() {
  usePageMeta({
    title: seo.pages['/projets'] ?? seo.siteTitle,
    description: projectsPage.intro,
    path: '/projets',
  });
  const [params, setParams] = useSearchParams();
  const filter = readFilter(params.get(PARAM));
  const visible = projects.filter((p) => filter === 'tous' || p.kind === filter);

  const choose = (id: FilterId) => {
    setParams(id === 'tous' ? {} : { [PARAM]: id }, { replace: true, preventScrollReset: true });
  };

  let splitIndex = 0;

  return (
    <>
      <Halo variant="projects" />

      <header className={`container ${styles.header}`}>
        <p className="overline overline-wide">{projectsPage.overline}</p>
        <h1 className="h1">{projectsPage.title}</h1>
        <p className={`lead ${styles.intro}`}>{projectsPage.intro}</p>
      </header>

      <div className={`container ${styles.filters}`} role="group" aria-label={ui.projectsFilterLabel}>
        {projectsPage.filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`${styles.chip} ${f.id === filter ? styles.chipActive : ''}`}
            aria-pressed={f.id === filter}
            onClick={() => choose(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div key={filter} className="fade-in">
        {visible.map((project, index) => {
          if (project.kind === 'stage' && project.visual) {
            return <WideProject key={project.slug} project={project} />;
          }
          if (project.visual) {
            const reversed = splitIndex++ % 2 === 1;
            return <SplitProject key={project.slug} project={project} reversed={reversed} first={index === 0} />;
          }
          return <OtherProject key={project.slug} project={project} />;
        })}
      </div>

      <ClosingCta title={projectsPage.closing} />
    </>
  );
}

function ProjectFacts({ project }: { project: Project }) {
  return (
    <>
      {project.context ? (
        <p className={styles.fact}>
          <span className={styles.factLabel}>{ui.contextLabel}</span> {project.context}
        </p>
      ) : null}
      {project.objective ? (
        <p className={styles.fact}>
          <span className={styles.factLabel}>{ui.objectiveLabel}</span> {project.objective}
        </p>
      ) : null}
    </>
  );
}

function DetailLink({ project }: { project: Project }) {
  if (!project.hasDetail) return null;
  return (
    <Link to={projectPath(project)} className={`link ${styles.detailLink}`}>
      {projectsPage.detailLink}
      <span className="visually-hidden"> : {project.title}</span>
    </Link>
  );
}

function WideProject({ project }: { project: Project }) {
  const headingId = `projet-${project.slug}`;
  return (
    <section className={`container ${styles.wide}`} aria-labelledby={headingId}>
      {project.visual ? (
        <Link to={projectPath(project)} className={styles.visualLink} tabIndex={-1} aria-hidden="true">
          <ProjectVisual id={project.visual} size="wide" decorative />
        </Link>
      ) : null}
      <div className={styles.wideBody}>
        <div className={styles.wideHead}>
          <p className={`overline ${styles.label}`}>{project.label}</p>
          <h2 id={headingId} className={`title ${styles.projectTitle} ${styles.wideTitle}`}>
            {project.title}
          </h2>
        </div>
        <div className={styles.wideText}>
          <ProjectFacts project={project} />
          <Tags items={project.tags} />
          <DetailLink project={project} />
        </div>
      </div>
    </section>
  );
}

function SplitProject({ project, reversed, first }: { project: Project; reversed: boolean; first: boolean }) {
  const headingId = `projet-${project.slug}`;
  return (
    <section
      className={`container ${styles.split} ${first ? styles.splitFirst : ''}`}
      aria-labelledby={headingId}
    >
      <div className={`${styles.splitInner} ${reversed ? styles.reversed : ''}`}>
        {project.visual ? (
          <div className={styles.splitVisual}>
            <ProjectVisual id={project.visual} size="split" className={styles.visualBox} />
          </div>
        ) : null}
        <div className={styles.splitText}>
          <p className="overline">{project.label}</p>
          <h2 id={headingId} className={`title ${styles.projectTitle}`}>
            {project.title}
          </h2>
          <p className={styles.paragraph}>{project.summary}</p>
          {project.objective ? <p className={styles.paragraph}>{project.objective}</p> : null}
          <Tags items={project.tags} />
          <DetailLink project={project} />
        </div>
      </div>
    </section>
  );
}

function OtherProject({ project }: { project: Project }) {
  const headingId = `projet-${project.slug}`;
  return (
    <section className={`container ${styles.other}`} aria-labelledby={headingId}>
      <div className={styles.otherInner}>
        <p className={`overline ${styles.otherLabel}`}>{project.label}</p>
        <div className={styles.otherBody}>
          <h2 id={headingId} className={`title ${styles.otherTitle}`}>
            {project.title}
          </h2>
          <p className={styles.otherText}>{project.summary}</p>
        </div>
      </div>
    </section>
  );
}
