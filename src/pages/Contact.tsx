import { Halo } from '../components/layout/Halo';
import { contact, seo } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './Contact.module.css';

export function Contact() {
  usePageMeta({
    title: seo.pages['/contact'] ?? seo.siteTitle,
    description: contact.intro,
    path: '/contact',
  });

  return (
    <>
      <Halo variant="contact" />
      <section className={`container ${styles.wrap}`}>
        <div className={styles.text}>
          <p className="overline overline-wide">{contact.overline}</p>
          <h1 className={`h1 ${styles.title}`}>{contact.title}</h1>
          <p className={`lead ${styles.intro}`}>{contact.intro}</p>
        </div>

        <ul className={`glass ${styles.panel}`}>
          {contact.rows.map((row) => {
            const external = row.href.startsWith('http');
            const download = row.href.endsWith('.pdf');
            return (
              <li key={row.label}>
                <a
                  className={styles.row}
                  href={row.href}
                  {...(external ? { rel: 'me noopener' } : {})}
                  {...(download ? { download: true } : {})}
                >
                  <span className={styles.rowText}>
                    <span className={styles.label}>{row.label}</span>
                    <span className={styles.value}>{row.value}</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">
                    {row.arrow}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
