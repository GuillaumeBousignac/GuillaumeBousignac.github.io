import { ui } from '../../data/content';
import styles from './Provisional.module.css';

const t = ui.visuals.electra;
const FONT = 'Inter, sans-serif';

type Size = 'wide' | 'tall' | 'split' | 'card' | 'cardSmall' | 'mobile';

/** Producteurs, câbles, stockage et machines (coordonnées reprises de la maquette). */
export function ElectraSvg({ size }: { size: Size }) {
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
  // Pleine largeur (détail) : le schéma 700 × 440 centré sur un fond 1152 × 460.
  return (
    <svg className={styles.svg} viewBox="0 0 1152 460" aria-hidden="true" focusable="false">
      <rect width="1152" height="460" fill="#171B20" />
      <g transform="translate(226 10)">
        <Split />
      </g>
    </svg>
  );
}

function Split() {
  return (
    <>
      <g fill="none" stroke="#6DB4C8" strokeWidth="2">
        <path d="M136 110 H300 V220 H360" />
        <path d="M136 330 H300 V220" />
        <path d="M432 220 H520 V110 H570" />
        <path d="M520 220 V330 H570" />
      </g>
      <g fill="#1E2328" stroke="#3A414A">
        <rect x="72" y="74" width="64" height="64" rx="6" />
        <rect x="72" y="298" width="64" height="64" rx="6" />
        <rect x="360" y="184" width="72" height="72" rx="6" stroke="#6DB4C8" />
        <rect x="570" y="74" width="64" height="64" rx="6" />
        <rect x="570" y="298" width="64" height="64" rx="6" />
      </g>
      <g fontFamily={FONT} fontSize="13" fill="#A3ABB5">
        <text x="72" y="158">{t.production}</text>
        <text x="72" y="382">{t.production}</text>
        <text x="362" y="278">{t.storage}</text>
        <text x="570" y="158">{t.machine}</text>
        <text x="570" y="382">{t.machine}</text>
      </g>
    </>
  );
}

function Card() {
  return (
    <svg className={styles.svg} viewBox="0 0 640 260" aria-hidden="true" focusable="false">
      <rect width="640" height="260" fill="#171B20" />
      <g fill="none" stroke="#6DB4C8" strokeWidth="2">
        <path d="M120 70 H260 V130 H330" />
        <path d="M120 190 H260 V130" />
        <path d="M394 130 H470 V70 H520" />
        <path d="M470 130 V190 H520" />
      </g>
      <g fill="#1E2328" stroke="#3A414A">
        <rect x="64" y="42" width="56" height="56" rx="6" />
        <rect x="64" y="162" width="56" height="56" rx="6" />
        <rect x="330" y="98" width="64" height="64" rx="6" stroke="#6DB4C8" />
        <rect x="520" y="42" width="56" height="56" rx="6" />
        <rect x="520" y="162" width="56" height="56" rx="6" />
      </g>
      <g fontFamily={FONT} fontSize="12" fill="#A3ABB5">
        <text x="64" y="116">{t.production}</text>
        <text x="64" y="236">{t.production}</text>
        <text x="332" y="180">{t.storage}</text>
        <text x="520" y="116">{t.machine}</text>
        <text x="520" y="236">{t.machine}</text>
      </g>
    </svg>
  );
}

function Mobile() {
  return (
    <svg className={styles.svg} viewBox="0 0 350 170" aria-hidden="true" focusable="false">
      <rect width="350" height="170" fill="#171B20" />
      <g fill="none" stroke="#6DB4C8" strokeWidth="1.6">
        <path d="M70 45 H140 V85 H160" />
        <path d="M70 125 H140 V85" />
        <path d="M200 85 H240 V45 H270" />
        <path d="M240 85 V125 H270" />
      </g>
      <g fill="#1E2328" stroke="#3A414A">
        <rect x="36" y="28" width="34" height="34" rx="5" />
        <rect x="36" y="108" width="34" height="34" rx="5" />
        <rect x="160" y="65" width="40" height="40" rx="5" stroke="#6DB4C8" />
        <rect x="270" y="28" width="34" height="34" rx="5" />
        <rect x="270" y="108" width="34" height="34" rx="5" />
      </g>
    </svg>
  );
}
