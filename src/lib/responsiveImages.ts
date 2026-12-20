import widths from '@/assets/portfolio/800w/widths';

// Portfolio screenshots are stored at 1344 to 1600px wide but most cards show them at about
// 600px. src/assets/portfolio/800w/ holds an 800px copy of every wide screenshot, and
// widths.ts the original width. This maps each full size asset URL to a srcset so mobile
// and card layouts download the small copy and large or high density screens keep the original.
const full = import.meta.glob('/src/assets/portfolio/*.webp', { eager: true, import: 'default' }) as Record<string, string>;
const small = import.meta.glob('/src/assets/portfolio/800w/*.webp', { eager: true, import: 'default' }) as Record<string, string>;
const originalWidths = widths;

const SRCSETS: Record<string, string> = {};
for (const [path, url] of Object.entries(full)) {
  const name = path.split('/').pop() as string;
  const smallUrl = small[`/src/assets/portfolio/800w/${name}`];
  const width = originalWidths[name];
  if (smallUrl && width) SRCSETS[url] = `${smallUrl} 800w, ${url} ${width}w`;
}

/** srcset for a portfolio screenshot URL, or undefined when no smaller copy exists. */
export const portfolioSrcSet = (url?: string): string | undefined => (url ? SRCSETS[url] : undefined);
