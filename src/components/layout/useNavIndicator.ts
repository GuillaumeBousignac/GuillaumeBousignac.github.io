import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocation } from 'react-router';

interface IndicatorState {
  style: CSSProperties;
  /** Faux tant que la première mesure n'est pas faite : pas de glissement depuis l'origine. */
  animate: boolean;
  visible: boolean;
}

/**
 * Pastille glissante sous le lien actif d'une liste de navigation.
 * Mesure le lien `aria-current="page"` (posé par NavLink) à chaque changement de page
 * et à chaque redimensionnement de la liste.
 */
export function useNavIndicator<T extends HTMLElement>() {
  const listRef = useRef<T>(null);
  const { pathname } = useLocation();
  const [state, setState] = useState<IndicatorState>({ style: {}, animate: false, visible: false });

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const active = list.querySelector<HTMLElement>('[aria-current="page"]');
      if (!active || active.offsetWidth === 0) {
        setState((s) => ({ ...s, visible: false }));
        return;
      }
      // Position relative à la liste (et non à l'offsetParent, qui peut être le <li>).
      const a = active.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      setState((s) => ({
        style: {
          width: a.width,
          height: a.height,
          transform: `translate(${a.left - l.left - list.clientLeft}px, ${a.top - l.top - list.clientTop}px)`,
        },
        // On n'anime qu'à partir du moment où une position précédente existe.
        animate: s.visible,
        visible: true,
      }));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [pathname]);

  return { listRef, ...state };
}
