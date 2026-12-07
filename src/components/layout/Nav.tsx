import { Link, NavLink } from 'react-router';
import { identity, nav, ui } from '../../data/content';
import { useNavIndicator } from './useNavIndicator';
import styles from './Nav.module.css';

/** Navigation de bureau : pastille de verre collante, pleine largeur. */
export function Nav() {
  const { listRef, ...indicator } = useNavIndicator<HTMLUListElement>();
  return (
    <div className={styles.wrap}>
      <nav className={`glass ${styles.nav}`} aria-label={ui.navLabel}>
        <Link to="/" className={`title ${styles.logo}`} aria-label={ui.homeLinkLabel}>
          {identity.shortName}
        </Link>
        <ul
          ref={listRef}
          className={styles.links}
          data-indicator={indicator.visible ? '' : undefined}
        >
          <li
            aria-hidden="true"
            className={`${styles.indicator} ${indicator.animate ? styles.animate : ''}`}
            style={indicator.style}
            hidden={!indicator.visible}
          />
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <a className={`${styles.cv}`} href={identity.cvFile} download>
          {identity.cvLabel}
        </a>
      </nav>
    </div>
  );
}
