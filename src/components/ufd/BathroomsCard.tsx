'use client';

import dynamic from 'next/dynamic';

const UfdStyles = dynamic(() => import('./UfdStyles'));

const HREF = 'https://jblantonbathrooms.com/';

/**
 * UFD-01 — the "J. Blanton Bathrooms" card ("Bath B", approved) that closes a services card grid. It is a
 * sibling `<article class="hub-card">` of the grid, so it takes the grid's own tracks; its geometry
 * (title, button, base) is measured identical to the neighbouring cards. Opens in a new tab.
 * The caller decides whether it renders (`ufdBathCardOnHub`, `UFD_BATHROOMS_CARD_ENABLED`).
 */
export default function BathroomsCard() {
  return (
    <article className="hub-card bath-b">
      <UfdStyles />
      <div className="bath-panel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/bathrooms/jblanton-bathrooms-logo-white.webp" alt="Bathrooms by J. Blanton" width={351} height={183} decoding="async" loading="lazy" />
      </div>
      <div className="bath-b-body">
        <h3 className="svc-title" style={{ margin: '16px 0 8px' }}>
          <a href={HREF} target="_blank" rel="noopener">Bathroom Remodeling</a>
        </h3>
        <p className="svc-desc" style={{ margin: '0 0 16px' }}>
          Planning a full remodel? J. Blanton Bathrooms handles the whole project, start to finish.
        </p>
        <a className="svc-cta bath-btn" href={HREF} target="_blank" rel="noopener">
          Visit J. Blanton Bathrooms{' '}
          <span aria-hidden="true" className="bath-ext">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false">
              <path d="M7 17L17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </span>
        </a>
      </div>
    </article>
  );
}
