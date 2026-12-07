import { Link } from 'react-router';
import { ui } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './NotFound.module.css';

export function NotFound() {
  const t = ui.notFound;
  usePageMeta({ title: t.seoTitle, description: t.text, path: '/404' });
  return (
    <section className={`container ${styles.wrap}`}>
      <p className="overline overline-wide">{t.overline}</p>
      <h1 className="h1">{t.title}</h1>
      <p className={`lead ${styles.text}`}>{t.text}</p>
      <Link to="/" className={`btn btn-primary ${styles.button}`}>
        {t.link}
      </Link>
    </section>
  );
}
