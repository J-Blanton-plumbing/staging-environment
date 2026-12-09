/**
 * Brief 232 (Fix 1) — the "man plumber" stock photo.
 *
 * The original (`https://d1rplazj5a80fb.cloudfront.net/images/manplumber.webp`, and its same-bytes
 * copy at `/images/manplumber.webp`) is 21.7 MB at 6000×3376. Every page that showed it as a plain
 * `<img>` also got a `<link rel="preload" as="image">` for it: React's SSR preloads EVERY `<img>`
 * that is not `loading="lazy"` (and not `fetchPriority="low"`), so phones downloaded 21.7 MB for a
 * photo below the fold.
 *
 * The site now serves `MANPLUMBER_SRC` — a 1600×900 WebP (~130 KB) made from the original with
 * sharp, same crop. It has a NEW name on purpose: CDN copies are cached `immutable` for a year
 * (Brief 218), so an overwrite would never reach a cached visitor.
 *
 * The originals are deliberately left in place (the CloudFront copy needs AWS access to replace, and
 * old WordPress links / emails still point at it). Nothing on the site may reference them again.
 */

/** The 1600×900 replacement, served from this app's `public/` folder. */
export const MANPLUMBER_SRC = '/images/manplumber-1600.webp';

/**
 * True for any spelling of the man-plumber photo (old CloudFront URL, old local copy, the new file).
 * Used to give exactly this image `loading="lazy"` — which is also what stops React emitting its
 * preload — without touching any other image's loading or preload (Brief 232 Fix 1, step 4:
 * "exclude this one" rather than change the generic rule sitewide).
 */
export function isManplumberSrc(src: string | null | undefined): boolean {
  return typeof src === 'string' && /(?:^|\/)manplumber(?:-1600)?\.webp(?:$|[?#])/i.test(src);
}

/** `'lazy'` for the man-plumber photo, otherwise `undefined` (the attribute is then not rendered). */
export function manplumberLoading(src: string | null | undefined): 'lazy' | undefined {
  return isManplumberSrc(src) ? 'lazy' : undefined;
}

/**
 * `{ loading: 'lazy' }` for the man-plumber photo, otherwise `{}` — spread it into an `<img>`.
 * Prefer this over `loading={manplumberLoading(src)}` in a server component: an explicit `undefined`
 * prop is serialized into the RSC payload as `"loading":"$undefined"`, which changes the bytes of
 * every page that shows any OTHER image through the same component (the byte gate catches it).
 */
export function manplumberLoadingProps(src: string | null | undefined): { loading?: 'lazy' } {
  return isManplumberSrc(src) ? { loading: 'lazy' } : {};
}
