'use client';

import './ufd.css';

/** The ONE importer of ufd.css. Renders nothing. Loaded with next/dynamic (CLAUDE.md gotcha 25) so the stylesheet is linked only on a page that renders the bar or the card. */
export default function UfdStyles() {
  return null;
}
