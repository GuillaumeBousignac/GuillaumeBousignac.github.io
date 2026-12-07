// Optimise le portrait : WebP en plusieurs largeurs (EXIF supprimés) + image Open Graph.
// Nécessite ImageMagick (`magick`). Usage : npm run images
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const source = resolve(root, 'assets/portrait.jpg');
const outDir = resolve(root, 'src/assets');
mkdirSync(outDir, { recursive: true });

for (const width of [400, 640, 800, 1200]) {
  const target = resolve(outDir, `portrait-${width}.webp`);
  execFileSync('magick', [source, '-auto-orient', '-strip', '-resize', `${width}x`, '-quality', '78', target]);
  console.log('écrit', target);
}

// Image de partage 1200 × 630, cadrée sur le haut du portrait, en JPEG pour la compatibilité.
const og = resolve(root, 'public/og-image.jpg');
execFileSync('magick', [
  source, '-auto-orient', '-strip', '-resize', '1200x', '-gravity', 'north', '-crop', '1200x630+0+260', '+repage',
  '-quality', '80', '-interlace', 'Plane', og,
]);
console.log('écrit', og);

// Capture du mod Electra : WebP en plusieurs largeurs.
const electra = resolve(root, 'assets/electra.png');
for (const width of [640, 960, 1280, 1908]) {
  const target = resolve(outDir, `electra-${width}.webp`);
  execFileSync('magick', [electra, '-strip', '-resize', `${width}x`, '-quality', '80', target]);
  console.log('écrit', target);
}

// Favicons de repli depuis public/favicon.svg : .ico (16/32/48) et icône Apple 180 px (PNG).
const svg = resolve(root, 'public/favicon.svg');
const tmp = [16, 32, 48].map((size) => {
  const out = resolve(root, `public/.favicon-${size}.png`);
  execFileSync('rsvg-convert', ['-w', String(size), '-h', String(size), '-o', out, svg]);
  return out;
});
execFileSync('magick', [...tmp, resolve(root, 'public/favicon.ico')]);
for (const file of tmp) rmSync(file);
execFileSync('rsvg-convert', ['-w', '180', '-h', '180', '-o', resolve(root, 'public/apple-touch-icon.png'), svg]);
console.log('écrit public/favicon.ico, public/apple-touch-icon.png');
