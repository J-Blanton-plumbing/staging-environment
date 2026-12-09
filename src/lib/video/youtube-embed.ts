/**
 * Brief 232 (Fix 4) — a media slot that holds a YouTube VIDEO instead of an image.
 *
 * The WordPress import (scripts/migrate-wp-city-services.ts) copied ACF's "vid_XXXXXXXXXXX means
 * video" convention verbatim into `city_service_pages.service_intro_image`. Rendered as an
 * `<img src="vid_oIInurlX5mc">` it was a relative URL — a 404 request (and, being an eager `<img>`,
 * a 404 PRELOAD) on every page that carried it, with the image's onError fallback photo in its
 * place instead of the video.
 *
 * `youtubeEmbedSrc()` recognises every shape a video can be stored in and returns the one URL
 * the page embeds:
 *
 *   vid_oIInurlX5mc                                     (the WordPress convention)
 *   oIInurlX5mc                                         (a bare 11-character id)
 *   https://www.youtube-nocookie.com/embed/oIInurlX5mc  (the stored form from Brief 232 on)
 *   https://www.youtube.com/embed/… · /watch?v=… · /shorts/… · https://youtu.be/…
 *
 * → `https://www.youtube-nocookie.com/embed/oIInurlX5mc`, or null for anything else (an image
 * path or URL), so callers keep rendering images exactly as before.
 *
 * A bare id is accepted only when it is EXACTLY 11 id characters with no `/` and no `.`, and does
 * not start with `img_` (the same import's image convention). A real image value always has a `/`
 * or a `.`, so no image can be mistaken for a video.
 */

const ID = '[A-Za-z0-9_-]{11}';
// `img_…` is the same import's IMAGE convention (e.g. `img_sewer`): never read one as a video id.
const BARE = new RegExp(`^(?:vid_(${ID})|(?!img_)(${ID}))$`, 'i');
const URL_RE = new RegExp(
  `^https?://(?:www\\.|m\\.)?(?:youtu\\.be/|youtube(?:-nocookie)?\\.com/(?:embed/|shorts/|watch\\?(?:[^#]*&)?v=))(${ID})(?:[?&#/].*)?$`
);

/** The YouTube id a media value refers to, or null when it is not a video. */
export function youtubeIdFromMedia(value: string | null | undefined): string | null {
  if (typeof value !== 'string') return null;
  const v = value.trim();
  if (!v) return null;
  const bare = v.match(BARE);
  if (bare) return bare[1] ?? bare[2];
  const url = v.match(URL_RE);
  return url ? url[1] : null;
}

/** The privacy-enhanced embed URL for a media value, or null when it is not a video. */
export function youtubeEmbedSrc(value: string | null | undefined): string | null {
  const id = youtubeIdFromMedia(value);
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}
