import { Link } from 'react-router';
import { Halo } from '../components/layout/Halo';
import { FeaturedProjects } from '../components/projects/FeaturedProjects';
import { ClosingCta } from '../components/ui/ClosingCta';
import { Portrait } from '../components/ui/Portrait';
import { home, identity, seo } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './Home.module.css';

export function Home() {
  usePageMeta({ title: seo.pages['/'] ?? seo.siteTitle, description: seo.description, path: '/' });
  const [firstName, ...lastName] = identity.name.split(' ');

  return (
    <>
      <Halo variant="home" />

      <section className={`container ${styles.hero}`}>
        <div className={`${styles.heroText} ${styles.rise}`}>
          <p className={`overline overline-wide ${styles.overline}`}>{home.overline}</p>
          <h1 className={`title ${styles.name}`}>
            {firstName}{' '}
            <br />
            {lastName.join(' ')}
          </h1>
          <p className={`title ${styles.role}`}>{identity.role}</p>
          <p className={`lead ${styles.intro}`}>{home.intro}</p>
          <div className={styles.actions}>
            <Link to="/projets" className="btn btn-primary">
              {home.actions.projects}
            </Link>
            <a href={identity.cvFile} className="btn" download>
              {home.actions.cv}
            </a>
            <Link to="/contact" className="btn btn-text">
              {home.actions.contact}
            </Link>
          </div>
        </div>
        <Portrait className={`${styles.portrait} ${styles.rise}`} priority />
      </section>

      <div className={`container ${styles.reperesWrap}`}>
        <dl className={styles.reperes}>
          {home.reperes.map((r) => (
            <div key={r.label} className={styles.repere}>
              <dt className={styles.repereLabel}>{r.label}</dt>
              <dd className={styles.repereValue}>
                {r.value}
                <span className={styles.repereDetail}>{r.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="container section" aria-labelledby="realisations">
        <div className={styles.sectionHead}>
          <h2 id="realisations" className="h2">
            {home.featuredTitle}
          </h2>
          <Link to="/projets" className={`link muted ${styles.allLink}`}>
            {home.featuredLink}
          </Link>
        </div>
        <FeaturedProjects />
      </section>

      <section className="container section" aria-labelledby="travail">
        <h2 id="travail" className={`h2 ${styles.workTitle}`}>
          {home.workTitle}
        </h2>
        <ol className="rows">
          {home.work.map((item) => (
            <li key={item.n} className={`row ${styles.workRow}`}>
              <span className={styles.workNumber} aria-hidden="true">
                {item.n}
              </span>
              <h3 className={`title ${styles.workName}`}>{item.title}</h3>
              <p className={styles.workText}>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <ClosingCta title={home.closing} large />
    </>
  );
}
