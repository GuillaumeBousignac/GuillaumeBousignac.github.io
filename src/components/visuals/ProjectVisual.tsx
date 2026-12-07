import type { ReactNode } from 'react';
import electra640 from '../../assets/electra-640.webp';
import electra960 from '../../assets/electra-960.webp';
import electra1280 from '../../assets/electra-1280.webp';
import electra1908 from '../../assets/electra-1908.webp';
import { ui } from '../../data/content';
import type { VisualId } from '../../data/types';
import { ApicilSvg } from './ApicilSvg';
import { ElectraSvg } from './ElectraSvg';
import { StormSvg } from './StormSvg';
import styles from './Provisional.module.css';

/** Formats repris de la maquette : wide (1152 px), tall (détail), split (7/12), card (accueil). */
export type VisualSize = 'wide' | 'tall' | 'split' | 'card' | 'cardSmall';

interface ProjectVisualProps {
  id: VisualId;
  size: VisualSize;
  className?: string | undefined;
  /** Rendu décoratif (lien voisin déjà explicite) : aria-hidden. */
  decorative?: boolean;
}

/** Projets qui disposent d'une vraie capture : elle remplace le schéma provisoire. */
const PHOTOS: Partial<Record<VisualId, { src: string; srcSet: string; width: number; height: number; alt: string }>> = {
  electra: {
    src: electra1280,
    srcSet: `${electra640} 640w, ${electra960} 960w, ${electra1280} 1280w, ${electra1908} 1908w`,
    width: 1908,
    height: 1028,
    alt: ui.visuals.electra.photoAlt,
  },
};

/** Largeur affichée selon le format, pour que le navigateur choisisse la bonne image. */
const SIZES: Record<VisualSize, string> = {
  wide: '(max-width: 820px) calc(100vw - 40px), 1152px',
  tall: '(max-width: 820px) calc(100vw - 40px), 1152px',
  split: '(max-width: 820px) calc(100vw - 40px), 700px',
  card: '(max-width: 820px) calc(100vw - 40px), 640px',
  cardSmall: '(max-width: 820px) calc(100vw - 40px), 400px',
};

function render(id: VisualId, size: VisualSize | 'mobile'): ReactNode {
  if (id === 'apicil') return <ApicilSvg size={size} />;
  if (id === 'electra') return <ElectraSvg size={size} />;
  return <StormSvg size={size} />;
}

function label(id: VisualId): string {
  return ui.visuals[id].aria;
}

/** Schéma provisoire d'un projet, avec l'étiquette « Visuel provisoire ». */
export function ProjectVisual({ id, size, className = '', decorative = false }: ProjectVisualProps) {
  const a11y = decorative
    ? { 'aria-hidden': true as const }
    : { role: 'img' as const, 'aria-label': label(id) };
  const photo = PHOTOS[id];
  if (photo) {
    return (
      <div className={`${styles.frame} ${size === 'cardSmall' ? styles.small : ''} ${className}`}>
        <div className={styles.media}>
          <img
            className={`${styles.photo} ${styles[`photo_${size}`]}`}
            src={photo.src}
            srcSet={photo.srcSet}
            sizes={SIZES[size]}
            width={photo.width}
            height={photo.height}
            alt={decorative ? '' : photo.alt}
            loading={size === 'tall' ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
      </div>
    );
  }

  // Variante bureau, et variante mobile (maquette 390 px, plus lisible) sur écran étroit.
  return (
    <div className={`${styles.frame} ${size === 'cardSmall' ? styles.small : ''} ${className}`}>
      <div className={styles.media} {...a11y}>
        <div className={styles.desktopOnly}>{render(id, size)}</div>
        <div className={styles.mobileOnly}>{render(id, 'mobile')}</div>
      </div>
      <span className={styles.badge}>{ui.provisional}</span>
    </div>
  );
}
