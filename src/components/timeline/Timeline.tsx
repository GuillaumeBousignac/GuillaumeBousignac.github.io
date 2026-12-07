import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { about, format, parcours, ui } from '../../data/content';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';
import styles from './Timeline.module.css';

const STEP_DELAY = 1500;
const last = parcours.length - 1;

/**
 * Frise du parcours : lecture automatique au chargement (1,5 s par étape, arrêt sur
 * la dernière), interrompue par toute action. Affichage direct de la dernière étape
 * avec prefers-reduced-motion.
 */
export function Timeline() {
  const [active, setActive] = useState(() => (prefersReducedMotion() ? last : 0));
  const [autoplay, setAutoplay] = useState(() => !prefersReducedMotion());
  const timers = useRef<number[]>([]);
  const dots = useRef<(HTMLButtonElement | null)[]>([]);

  const clear = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  /** Programme les étapes suivantes (aucun changement d'état immédiat). */
  const schedule = useCallback(() => {
    clear();
    for (let i = 1; i <= last; i++) {
      timers.current.push(
        window.setTimeout(() => {
          setActive(i);
          if (i === last) setAutoplay(false);
        }, STEP_DELAY * i),
      );
    }
  }, [clear]);

  const play = () => {
    clear();
    if (prefersReducedMotion()) {
      setAutoplay(false);
      setActive(last);
      return;
    }
    setAutoplay(true);
    setActive(0);
    schedule();
  };

  // Lecture automatique au chargement ; l'état initial est déjà l'étape 1.
  useEffect(() => {
    if (!prefersReducedMotion()) schedule();
    return clear;
  }, [schedule, clear]);

  const go = (index: number, focus = false) => {
    clear();
    setAutoplay(false);
    const next = Math.max(0, Math.min(last, index));
    setActive(next);
    if (focus) dots.current[next]?.focus();
  };

  const onDotKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: last,
    };
    const target = moves[event.key];
    if (target === undefined) return;
    event.preventDefault();
    go(target, true);
  };

  const step = parcours[active];
  const fill = last > 0 ? (active / last) * 100 : 0;

  return (
    <div className={styles.timeline}>
      <div className={styles.head}>
        <h2 id="parcours" className="h2">
          {about.timelineTitle}
        </h2>
        <button type="button" className={`${styles.ghost} ${styles.replay}`} onClick={play}>
          {about.timelineReplay}
        </button>
      </div>

      <ol className={styles.track} aria-label={ui.timeline.label}>
        <span className={styles.rail} aria-hidden="true">
          <span className={styles.fill} style={{ width: `${fill}%` }} />
        </span>
        {parcours.map((item, i) => {
          const state = i === active ? styles.current : i < active ? styles.past : styles.future;
          return (
            <li key={item.short} className={`${styles.step} ${state}`}>
              <button
                ref={(el) => {
                  dots.current[i] = el;
                }}
                type="button"
                className={styles.dot}
                aria-label={format(ui.timeline.stepAria, { n: i + 1, title: item.short })}
                aria-current={i === active ? 'step' : undefined}
                aria-controls="frise-detail"
                onClick={() => go(i)}
                onKeyDown={(e) => onDotKey(e, i)}
              />
              <div className={styles.stepText} aria-hidden="true" onClick={() => go(i)}>
                <span className={styles.period}>{item.period}</span>
                <span className={`title ${styles.short}`}>{item.short}</span>
              </div>
            </li>
          );
        })}
      </ol>

      <div
        id="frise-detail"
        className={styles.panelWrap}
        aria-live={autoplay ? 'off' : 'polite'}
        aria-atomic="true"
      >
        {step ? (
          <div key={active} className={styles.panel}>
            <div className={styles.panelHead}>
              <p className={styles.panelPeriod}>{step.detailPeriod}</p>
              <h3 className={`title ${styles.panelTitle}`}>{step.title}</h3>
            </div>
            <div className={styles.panelBody}>
              <p className={styles.panelText}>{step.text}</p>
              {step.link ? (
                <Link to={step.link.to} className={`link ${styles.panelLink}`}>
                  {step.link.label}
                </Link>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.ghost}
          aria-label={ui.timeline.prevAria}
          disabled={active === 0}
          onClick={() => go(active - 1)}
        >
          {about.timelinePrev}
        </button>
        <button
          type="button"
          className={styles.ghost}
          aria-label={ui.timeline.nextAria}
          disabled={active === last}
          onClick={() => go(active + 1)}
        >
          {about.timelineNext}
        </button>
      </div>
    </div>
  );
}
