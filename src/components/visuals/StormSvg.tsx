import styles from './Provisional.module.css';

type Size = 'wide' | 'tall' | 'split' | 'card' | 'cardSmall' | 'mobile';

/** Nuage d'orage, arcs concentriques et éclair (coordonnées reprises de la maquette). */
export function StormSvg({ size }: { size: Size }) {
  if (size === 'mobile') return <Mobile />;
  if (size === 'card' || size === 'cardSmall') return <Card />;
  if (size === 'split') {
    return (
      <svg className={styles.svg} viewBox="0 0 700 440" aria-hidden="true" focusable="false">
        <rect width="700" height="440" fill="#171B20" />
        <Split />
      </svg>
    );
  }
  return (
    <svg className={styles.svg} viewBox="0 0 1152 460" aria-hidden="true" focusable="false">
      <rect width="1152" height="460" fill="#171B20" />
      <path d="M0 350 H1152" stroke="#3A414A" />
      <g transform="translate(226 10)">
        <Split horizon={false} />
      </g>
    </svg>
  );
}

function Split({ horizon = true }: { horizon?: boolean }) {
  return (
    <>
      <g fill="none" stroke="#2B3037">
        <path d="M80 340 A270 270 0 0 1 620 340" />
        <path d="M140 340 A210 210 0 0 1 560 340" />
        <path d="M200 340 A150 150 0 0 1 500 340" />
      </g>
      <path
        d="M140 130 C190 84 300 74 360 96 C440 72 560 94 580 140 C480 154 250 154 140 130 Z"
        fill="#1E2328"
        stroke="#3A414A"
      />
      <path d="M360 150 L338 214 L366 214 L332 340" fill="none" stroke="#6DB4C8" strokeWidth="2" />
      {horizon ? <path d="M0 340 H700" stroke="#3A414A" /> : null}
    </>
  );
}

function Card() {
  return (
    <svg className={styles.svg} viewBox="0 0 640 260" aria-hidden="true" focusable="false">
      <rect width="640" height="260" fill="#171B20" />
      <g fill="none" stroke="#2B3037">
        <path d="M80 200 A240 240 0 0 1 560 200" />
        <path d="M130 200 A190 190 0 0 1 510 200" />
        <path d="M180 200 A140 140 0 0 1 460 200" />
      </g>
      <path
        d="M130 80 C170 44 270 36 330 56 C400 34 500 54 520 92 C430 104 230 104 130 80 Z"
        fill="#1E2328"
        stroke="#3A414A"
      />
      <path d="M330 100 L312 146 L336 146 L308 200" fill="none" stroke="#6DB4C8" strokeWidth="2" />
      <path d="M0 200 H640" stroke="#3A414A" />
    </svg>
  );
}

function Mobile() {
  return (
    <svg className={styles.svg} viewBox="0 0 350 170" aria-hidden="true" focusable="false">
      <rect width="350" height="170" fill="#171B20" />
      <g fill="none" stroke="#2B3037">
        <path d="M40 130 A135 135 0 0 1 310 130" />
        <path d="M80 130 A95 95 0 0 1 270 130" />
      </g>
      <path d="M70 52 C95 28 150 24 180 36 C220 22 280 34 290 58 C240 66 120 66 70 52 Z" fill="#1E2328" stroke="#3A414A" />
      <path d="M180 66 L168 94 L184 94 L164 130" fill="none" stroke="#6DB4C8" strokeWidth="1.6" />
      <path d="M0 130 H350" stroke="#3A414A" />
    </svg>
  );
}
