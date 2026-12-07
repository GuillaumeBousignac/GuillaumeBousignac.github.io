import { Link } from 'react-router';
import { Halo } from '../components/layout/Halo';
import { Timeline } from '../components/timeline/Timeline';
import { ClosingCta } from '../components/ui/ClosingCta';
import { Portrait } from '../components/ui/Portrait';
import { Todo } from '../components/ui/Todo';
import { about, identity, seo, ui } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './About.module.css';

export function About() {
  usePageMeta({
    title: seo.pages['/a-propos'] ?? seo.siteTitle,
    description: about.paragraphs.join(' '),
    path: '/a-propos',
  });
  const [first, ...rest] = about.paragraphs;

  return (
    <>
      <Halo variant="about" />

      <header className={`container ${styles.header}`}>
        <p className="overline overline-wide">{about.overline}</p>
        <h1 className="h1">{about.title}</h1>
      </header>

      <section className={`container ${styles.intro}`}>
        <Portrait className={styles.portrait} priority />
        <div className={styles.text}>
          {first ? <p className={styles.first}>{first}</p> : null}
          {rest.map((p) => (
            <p key={p} className={styles.paragraph}>
              {p}
            </p>
          ))}
          <div className={styles.actions}>
            <a href={identity.cvFile} className="btn btn-primary" download>
              {identity.cvLabel}
            </a>
            <Link to="/projets" className="btn">
              {ui.aboutProjectsButton}
            </Link>
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="parcours">
        <Timeline />
      </section>

      <section className="container section" aria-labelledby="methode">
        <h2 id="methode" className={`h2 ${styles.sectionTitle}`}>
          {about.approachTitle}
        </h2>
        <Todo note={about.approachNote} />
        <ul className={styles.approach}>
          {about.approach.map((item) => (
            <li key={item.title} className={styles.approachItem}>
              <h3 className={`title ${styles.approachTitle}`}>{item.title}</h3>
              <p className={styles.approachText}>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section" aria-labelledby="technologies">
        <h2 id="technologies" className={`h2 ${styles.sectionTitle}`}>
          {about.techTitle}
        </h2>
        <dl className={`rows ${styles.tech}`}>
          {about.technologies.map((row) => (
            <div key={row.label} className={styles.techRow}>
              <dt className={styles.techLabel}>{row.label}</dt>
              <dd className={styles.techItems}>{row.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ClosingCta title={about.closing} />
    </>
  );
}
