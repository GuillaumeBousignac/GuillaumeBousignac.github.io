import { Link } from 'react-router';
import { projectPath, projects } from '../../data/content';
import type { Project } from '../../data/types';
import { Tags } from '../ui/Tags';
import { ProjectVisual } from '../visuals/ProjectVisual';
import styles from './FeaturedProjects.module.css';

/** Composition éditoriale de l'accueil : une grande carte, deux cartes empilées. */
export function FeaturedProjects() {
  const withVisual = projects.filter((p) => p.visual !== null && p.hasDetail);
  const [main, ...others] = withVisual;
  if (!main) return null;

  return (
    <div className={styles.grid}>
      <Card project={main} large />
      {others.length > 0 ? (
        <div className={styles.stack}>
          {others.slice(0, 2).map((p) => (
            <Card key={p.slug} project={p} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Card({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <Link to={projectPath(project)} className={`${styles.card} ${large ? styles.large : styles.small}`}>
      {project.visual ? (
        <ProjectVisual id={project.visual} size={large ? 'card' : 'cardSmall'} className={styles.visual} />
      ) : null}
      <div className={styles.body}>
        <p className="overline">{project.label}</p>
        <h3 className={`title ${styles.title}`}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>
        {large ? (
          <Tags items={project.tags} className={styles.tags} />
        ) : (
          <p className={styles.tagLine}>{project.tags.join(' · ')}</p>
        )}
      </div>
    </Link>
  );
}
