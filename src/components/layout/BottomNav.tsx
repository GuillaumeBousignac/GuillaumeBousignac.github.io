import { NavLink } from 'react-router';
import { nav, ui } from '../../data/content';
import { useNavIndicator } from './useNavIndicator';
import styles from './BottomNav.module.css';

/** Navigation basse mobile : pastille de verre fixée en bas. */
export function BottomNav() {
  const { listRef, ...indicator } = useNavIndicator<HTMLUListElement>();
  return (
    <nav className={`glass ${styles.nav}`} aria-label={ui.navLabel}>
      <ul
          ref={listRef}
          className={styles.list}
          data-indicator={indicator.visible ? '' : undefined}
        >
          <li
            aria-hidden="true"
            className={`${styles.indicator} ${indicator.animate ? styles.animate : ''}`}
            style={indicator.style}
            hidden={!indicator.visible}
          />
        {nav.map((item) => (
          <li key={item.to} className={styles.item}>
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
    </nav>
  );
}
