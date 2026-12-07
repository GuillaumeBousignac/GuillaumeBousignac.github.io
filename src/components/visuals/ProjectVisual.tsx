import type { ReactNode } from 'react';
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
