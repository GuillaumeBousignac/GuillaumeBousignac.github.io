import { Link } from 'react-router';
import { ui } from '../../data/content';
import styles from './ClosingCta.module.css';

/** Bloc de contact de fin de page : filet, grand titre, bouton vers /contact. */
export function ClosingCta({ title, large = false }: { title: string; large?: boolean }) {
  return (
    <section className={`container section ${styles.wrap}`} aria-labelledby="fin-titre" data-closing-cta>
      <div className={styles.inner}>
        <h2 id="fin-titre" className={`title ${styles.title} ${large ? styles.large : ''}`}>
          {title}
        </h2>
        <Link to="/contact" className={`btn btn-primary btn-large ${styles.button}`}>
          {ui.contactButton}
        </Link>
      </div>
    </section>
  );
}
