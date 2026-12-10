import { organizationNode, type OrganizationNode } from '@/lib/schema/organization-ref';
import { isoDuration, parseYouTubeId, uploadDateIso, youTubeThumbnail, type SaContent } from '@/lib/cms/straight-answers';

/**
 * Brief 233 (Track D) — the Straight Answers watch page's VideoObject (SA_Page_Spec §5).
 *
 * name = the H1 (= the YouTube title); thumbnailUrl = maxresdefault (the og:image uses the SAME URL);
 * uploadDate = the YouTube publish time with Chicago's offset (-06:00 Nov–Mar, -05:00 otherwise —
 * the prototype's -08:00 was a defect); duration ISO 8601; embedUrl; publisher = the site's one
 * Organization node (ORG_ID, the BlogPosting publisher). Returns null when the page has no valid
 * video id or upload date (the editor refuses to publish such a page). NEVER Review, AggregateRating
 * or BlogPosting on a watch page (validate-jsonld.ts checks). T-004: the page's FAQPage is separate
 * (kh-faq-page.ts).
 *
 * The page's BreadcrumbList is emitted separately (the crumbs nav, as on every Knowledge Hub page), so
 * the post-deploy F4 check — which reads a top-level BreadcrumbList — covers watch pages too.
 */
export interface VideoObjectNode {
  '@context': 'https://schema.org';
  '@type': 'VideoObject';
  name: string;
  description?: string;
  thumbnailUrl: string;
  uploadDate: string;
  duration?: string;
  embedUrl: string;
  publisher: OrganizationNode;
}

/** Schema embedUrl: the standard YouTube embed URL, the one Google's video indexing recognises. */
export const YOUTUBE_EMBED_ORIGIN = 'https://www.youtube.com';
/** The watch page's player iframe: privacy-enhanced mode. Chapter seeking (postMessage seekTo) was verified to work on it (Brief 233). */
export const YOUTUBE_PLAYER_ORIGIN = 'https://www.youtube-nocookie.com';

export function saVideoObject(input: { title: string; description: string; sa: SaContent }): VideoObjectNode | null {
  const id = parseYouTubeId(input.sa.video_id);
  const uploadDate = uploadDateIso(input.sa.upload_date);
  if (!id || !uploadDate || !input.title.trim()) return null;
  const node: VideoObjectNode = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: input.title.trim(),
    thumbnailUrl: youTubeThumbnail(id),
    uploadDate,
    embedUrl: `${YOUTUBE_EMBED_ORIGIN}/embed/${id}`,
    publisher: organizationNode(),
  };
  const description = input.description.trim();
  if (description) node.description = description;
  if (input.sa.duration > 0) node.duration = isoDuration(input.sa.duration);
  // fixed key order (the page JSON.stringifies this object as is)
  return {
    '@context': node['@context'],
    '@type': node['@type'],
    name: node.name,
    ...(node.description ? { description: node.description } : {}),
    thumbnailUrl: node.thumbnailUrl,
    uploadDate: node.uploadDate,
    ...(node.duration ? { duration: node.duration } : {}),
    embedUrl: node.embedUrl,
    publisher: node.publisher,
  };
}
