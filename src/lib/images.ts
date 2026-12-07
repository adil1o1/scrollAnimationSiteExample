import type { ImageMetadata } from 'astro';

// Alle Bilder aus src/assets/img/ – in site.ts genügt der Dateiname.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/img/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

export function img(name: string): ImageMetadata {
  const hit = Object.entries(files).find(([path]) => path.split('/').pop() === name);
  if (!hit) {
    throw new Error(`Bild "${name}" nicht gefunden. Liegt es in src/assets/img/ ?`);
  }
  return hit[1].default;
}
