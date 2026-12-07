import { ui } from '../../data/content';
import styles from './Provisional.module.css';

const t = ui.visuals.apicil;
const FONT = 'Inter, sans-serif';

type Size = 'wide' | 'tall' | 'split' | 'card' | 'cardSmall' | 'mobile';

/** Portail Gaïa relié à quatre assistants (coordonnées reprises de la maquette). */
export function ApicilSvg({ size }: { size: Size }) {
  if (size === 'mobile') return <Mobile />;
  if (size === 'card' || size === 'cardSmall') return <Card />;
  return <Wide tall={size === 'tall'} />;
}

function Wide({ tall }: { tall: boolean }) {
  const h = tall ? 460 : 420;
  const top = tall ? 64 : 56;
  const portalH = tall ? 332 : 308;
  const mid = tall ? 230 : 210;
  const ys = tall ? [64, 148, 256, 340] : [56, 132, 232, 308];
  const bar = top + 72;
  return (
    <svg className={styles.svg} viewBox={`0 0 1152 ${h}`} aria-hidden="true" focusable="false">
      <rect width="1152" height={h} fill="#171B20" />
      <rect x="96" y={top} width="280" height={portalH} rx="8" fill="#1E2328" stroke="#2B3037" />
      <text x="124" y={top + 44} fill="#ECEEF0" fontFamily={FONT} fontSize="17" fontWeight="600">
        {t.portal}
      </text>
      {[224, 176, 200, 140].map((w, i) => (
        <rect key={i} x="124" y={bar + i * 26} width={w} height="9" rx="4" fill="#2B3037" />
      ))}
      <g fill="none" stroke="#6DB4C8" strokeWidth="1.5">
        {ys.map((y) => (
          <path key={y} d={`M376 ${mid} H500 V${y + 28} H620`} />
        ))}
      </g>
      <circle cx="500" cy={mid} r="4" fill="#6DB4C8" />
      <g fontFamily={FONT} fontSize="16" fill="#A3ABB5">
        {ys.map((y, i) => (
          <g key={y}>
            <rect x="620" y={y} width="400" height="56" rx="8" fill="#1E2328" stroke="#2B3037" />
            <text x="644" y={y + 34}>
              {t.items[i]}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

function Card() {
  const ys = [56, 136, 216, 296];
  return (
    <svg className={styles.svg} viewBox="0 0 640 400" aria-hidden="true" focusable="false">
      <rect width="640" height="400" fill="#171B20" />
      <rect x="40" y="48" width="200" height="304" rx="8" fill="#1E2328" stroke="#2B3037" />
      <text x="64" y="86" fill="#ECEEF0" fontFamily={FONT} fontSize="15" fontWeight="600">
        {t.portalMedium}
      </text>
      {[152, 120, 136, 96].map((w, i) => (
        <rect key={i} x="64" y={108 + i * 22} width={w} height="8" rx="4" fill="#2B3037" />
      ))}
      <g fill="none" stroke="#6DB4C8" strokeWidth="1.5">
        {ys.map((y) => (
          <path key={y} d={`M240 200 H310 V${y + 24} H380`} />
        ))}
      </g>
      <circle cx="310" cy="200" r="4" fill="#6DB4C8" />
      <g fontFamily={FONT} fontSize="14" fill="#A3ABB5">
        {ys.map((y, i) => (
          <g key={y}>
            <rect x="380" y={y} width="220" height="48" rx="8" fill="#1E2328" stroke="#2B3037" />
            <text x="400" y={y + 29}>
              {t.itemsMedium[i]}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

function Mobile() {
  const ys = [22, 64, 110, 152];
  return (
    <svg className={styles.svg} viewBox="0 0 350 210" aria-hidden="true" focusable="false">
      <rect width="350" height="210" fill="#171B20" />
      <rect x="16" y="22" width="96" height="166" rx="8" fill="#1E2328" stroke="#2B3037" />
      <text x="28" y="48" fill="#ECEEF0" fontFamily={FONT} fontSize="13" fontWeight="600">
        {t.portalShort}
      </text>
      {[70, 54, 62].map((w, i) => (
        <rect key={i} x="28" y={62 + i * 16} width={w} height="6" rx="3" fill="#2B3037" />
      ))}
      <g fill="none" stroke="#6DB4C8" strokeWidth="1.3">
        {ys.map((y) => (
          <path key={y} d={`M112 105 H136 V${y + 18} H160`} />
        ))}
      </g>
      <g fontFamily={FONT} fontSize="12.5" fill="#A3ABB5">
        {ys.map((y, i) => (
          <g key={y}>
            <rect x="160" y={y} width="176" height="36" rx="6" fill="#1E2328" stroke="#2B3037" />
            <text x="172" y={y + 23}>
              {t.itemsShort[i]}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
