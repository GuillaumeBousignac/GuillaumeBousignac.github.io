import { Link, useParams } from 'react-router';
import { Halo } from '../components/layout/Halo';
import { Tags } from '../components/ui/Tags';
import { Todo } from '../components/ui/Todo';
import { ProjectVisual } from '../components/visuals/ProjectVisual';
import { findProject, seo, ui } from '../data/content';
import type { Project } from '../data/types';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFound } from './NotFound';
import styles from './ProjectDetail.module.css';

export function ProjectDetail() {
  const { slug } = useParams();
  const project = findProject(slug);
  if (!project) return <NotFound />;
  return <DetailView key={project.slug} project={project} />;
}

/**
 * Gabarit unique. Une rubrique sans contenu dans content.json n'est pas affichée ;
 * en développement, un repère « À compléter » signale le manque.
 */
function DetailView({ project }: { project: Project }) {
  const d = project.detail;
  const path = `/projets/${project.slug}`;
  usePageMeta({
    title: seo.pages[path] ?? project.title + seo.titleSuffix,
    description: d?.intro ?? project.summary,
    path,
  });
  const s = ui.detailSections;
  const sheetTags = d?.sheetTags ?? project.tags;

  return (
    <>
      <Halo variant="detail" />

      <header className={`container ${styles.header}`}>
        <Link to="/projets" className={`link muted ${styles.back}`}>
          {ui.backToProjects}
        </Link>
        <p className={`overline overline-wide ${styles.overline}`}>{d?.overline ?? project.label}</p>
        <h1 className="h1">{project.title}</h1>
        <p className={styles.intro}>{d?.intro ?? project.summary}</p>
      </header>

      {project.visual ? (
        <figure className={`container ${styles.figure}`}>
          <ProjectVisual id={project.visual} size="tall" className={styles.visual} />
          {d?.visualNote ? <figcaption className={styles.caption}>{d.visualNote}</figcaption> : null}
        </figure>
      ) : null}

      <div className={`container ${styles.body}`}>
        <div className={styles.main}>
          <section aria-labelledby="contexte">
            <h2 id="contexte" className={`overline ${styles.sectionLabel} ${styles.first}`}>
              {s.context}
            </h2>
            {d?.contextText ? (
              <p className={styles.contextText}>{d.contextText}</p>
            ) : (
              <div className={styles.facts}>
                {project.context ? <p className={styles.contextText}>{project.context}</p> : null}
                {project.objective ? <p className={styles.contextText}>{project.objective}</p> : null}
              </div>
            )}
          </section>

          {d && d.deliverables.length > 0 ? (
            <section aria-labelledby="realisations">
              <h2 id="realisations" className={`overline ${styles.sectionLabel}`}>
                {s.deliverables}
              </h2>
              <ol className="rows">
                {d.deliverables.map((item) => (
                  <li key={item.n} className={`row ${styles.deliverable}`}>
                    <span className={styles.number} aria-hidden="true">
                      {item.n}
                    </span>
                    <div className={styles.deliverableBody}>
                      <h3 className={`title ${styles.deliverableTitle}`}>{item.title}</h3>
                      <p className={styles.deliverableText}>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ) : (
            <Todo note={s.deliverables} />
          )}

          {d?.research ? (
            <section aria-labelledby="recherches">
              <h2 id="recherches" className={`overline ${styles.sectionLabel}`}>
                {s.research}
              </h2>
              <p className={styles.research}>{d.research}</p>
            </section>
          ) : null}
        </div>

        <aside className={`glass ${styles.sheet}`} aria-label={s.sheetLabel}>
          {d && d.sheet.length > 0 ? (
            <dl className={styles.sheetList}>
              {d.sheet.map((row) => (
                <div key={row.label}>
                  <dt className={styles.sheetLabel}>{row.label}</dt>
                  <dd className={styles.sheetValue}>{row.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <Todo note={s.sheetLabel} />
          )}
          {sheetTags.length > 0 ? (
            <div>
              <h2 className={`${styles.sheetLabel} ${styles.sheetTagsLabel}`}>{s.technologies}</h2>
              <Tags items={sheetTags} tagClassName={styles.sheetTag} />
            </div>
          ) : null}
        </aside>
      </div>

      {d?.takeaway ? (
        <section className={`container ${styles.takeawayWrap}`} aria-labelledby="retenir">
          <div className={styles.takeaway}>
            <h2 id="retenir" className={`overline ${styles.takeawayLabel}`}>
              {s.takeaway}
            </h2>
            <p className={`title ${styles.quote}`}>{d.takeaway}</p>
          </div>
        </section>
      ) : (
        <div className="container">
          <Todo note={s.takeaway} />
        </div>
      )}

      <div className={`container ${styles.endWrap}`} data-closing-cta>
        <div className={styles.end}>
          <Link to="/projets" className={`link muted ${styles.endBack}`}>
            {ui.returnToProjects}
          </Link>
          <Link to="/contact" className="btn btn-primary">
            {ui.contactButton}
          </Link>
        </div>
      </div>
    </>
  );
}
