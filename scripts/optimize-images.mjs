// Optimise le portrait : WebP en plusieurs largeurs (EXIF supprimés) + image Open Graph.
// Nécessite ImageMagick (`magick`). Usage : npm run images
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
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
