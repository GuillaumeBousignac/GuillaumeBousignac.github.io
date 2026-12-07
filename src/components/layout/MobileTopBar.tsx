import { Link } from 'react-router';
import { identity, ui } from '../../data/content';
import styles from './MobileTopBar.module.css';

/** Barre haute mobile : logo et bouton CV (surface opaque, pas de verre). */
export function MobileTopBar() {
  return (
    <header className={styles.bar}>
      <Link to="/" className={`title ${styles.logo}`} aria-label={ui.homeLinkLabel}>
        {identity.shortName}
      </Link>
      <a className={styles.cv} href={identity.cvFile} download>
        {identity.cvLabel}
      </a>
    </header>
  );
}
