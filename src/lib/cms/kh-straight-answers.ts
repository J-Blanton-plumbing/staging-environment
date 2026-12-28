import pool from '@/lib/db';
import { normalizeSa, parseYouTubeId, saReleasedSql, youTubeThumbnail } from '@/lib/cms/straight-answers';

/**
 * Brief 233 (Track D) — the "More Straight Answers" cards of a watch page: the slugs its editor picked
 * (v2.sa.more, ≤3), in that order, each ONLY while it is a PUBLISHED watch page (a draft, a deleted or
 * a non-SA article renders no card — never a dead link). Never throws: a failure renders no section.
 */
export interface SaCard {
  href: string;
  title: string;
  image: string;
  category: string;
  duration: number;
}

export async function getSaCards(slugs: readonly string[], excludeSlug: string): Promise<SaCard[]> {
  const wanted = slugs.filter((s) => s && s !== excludeSlug);
  if (!wanted.length) return [];
  try {
    const res = await pool.query<{ slug: string; title: string; image: string | null; v2: unknown }>(
      `SELECT slug, title, image, to_jsonb(a) -> 'v2' AS v2
         FROM cms_articles a
        WHERE slug = ANY($1::text[]) AND status = 'published' AND to_jsonb(a) ->> 'template' = 'sa-watch' AND ${saReleasedSql('a')}`,
      [wanted]
    );
    const bySlug = new Map(res.rows.map((r) => [r.slug, r]));
    return wanted.flatMap((slug) => {
      const r = bySlug.get(slug);
      if (!r) return [];
      const sa = normalizeSa((r.v2 as { sa?: unknown } | null)?.sa);
      const id = parseYouTubeId(sa.video_id);
      return [
        {
          href: `/knowledge-hub/${r.slug}`,
          title: r.title,
          image: (r.image ?? '').trim() || (id ? youTubeThumbnail(id) : ''),
          category: sa.category_label,
          duration: sa.duration,
        },
      ];
    });
  } catch (err) {
    console.error('[kh-straight-answers] getSaCards failed', err);
    return [];
  }
}
