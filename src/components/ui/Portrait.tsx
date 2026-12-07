import src400 from '../../assets/portrait-400.webp';
import src640 from '../../assets/portrait-640.webp';
import src800 from '../../assets/portrait-800.webp';
import src1200 from '../../assets/portrait-1200.webp';
import { home } from '../../data/content';
import styles from './Portrait.module.css';

interface PortraitProps {
  caption?: string[];
  className?: string | undefined;
  priority?: boolean;
}

/** Portrait 4/5, rayon 14 px, traitement atténué ; légende en verre facultative. */
export function Portrait({ caption, className = '', priority = false }: PortraitProps) {
  return (
    <figure className={`${styles.frame} ${className}`}>
      <img
        className={styles.img}
        src={src800}
        srcSet={`${src400} 400w, ${src640} 640w, ${src800} 800w, ${src1200} 1200w`}
        sizes="(max-width: 820px) calc(100vw - 40px), 400px"
        width={800}
        height={1067}
        alt={home.portraitAlt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(priority ? { fetchPriority: 'high' as const } : {})}
      />
      {caption && caption.length > 0 ? (
        <figcaption className={`glass ${styles.caption}`}>
          {caption.map((part, i) => (
            <span key={part} className={i > 0 ? 'muted' : undefined}>
              {part}
            </span>
          ))}
        </figcaption>
      ) : null}
    </figure>
  );
}
