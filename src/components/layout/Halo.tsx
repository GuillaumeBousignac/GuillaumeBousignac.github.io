import styles from './Halo.module.css';

export type HaloVariant = 'home' | 'projects' | 'detail' | 'about' | 'contact';

/** Halo d'ambiance radial, une seule teinte, derrière le haut de page. */
export function Halo({ variant }: { variant: HaloVariant }) {
  return <div className={`${styles.halo} ${styles[variant]}`} aria-hidden="true" />;
}
