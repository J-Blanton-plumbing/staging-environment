'use client';

import '@/app/knowledge-hub/[slug]/sa-watch.css';

/**
 * Brief 233 — the ONE importer of sa-watch.css. Renders nothing. Loaded with next/dynamic from
 * SaWatchClient so the stylesheet is linked on Straight Answers watch pages only (gotcha 25).
 */
export default function SaWatchStyles() {
  return null;
}
