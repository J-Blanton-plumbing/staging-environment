'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';

const SaWatchStyles = dynamic(() => import('./SaWatchStyles'));

/**
 * Brief 233 (Track D) — the watch page's two behaviours, ported from the prototype's inline scripts:
 *
 *  1. Chapters: a click, Enter or Space on a chapter marks it current and asks the YouTube player
 *     (iframe #yt, loaded with enablejsapi=1) to seekTo that second and play, through the IFrame
 *     API's postMessage commands, then scrolls the player into view.
 *  2. The call pill hides (`off`) while the service CTA — which repeats the call — is on screen.
 *
 * Renders only the code-split stylesheet. Listeners are removed on unmount.
 */
export default function SaWatchClient() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.sa-watch');
    if (!root) return;
    const cleanups: (() => void)[] = [];

    const frame = root.querySelector<HTMLIFrameElement>('#yt');
    const items = Array.from(root.querySelectorAll<HTMLElement>('.chap li[data-t]'));
    const go = (li: HTMLElement) => {
      items.forEach((x) => x.classList.toggle('on', x === li));
      const w = frame?.contentWindow;
      if (!frame || !w) return;
      const send = (func: string, args: unknown[] = []) => w.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
      send('seekTo', [Number(li.dataset.t) || 0, true]);
      send('playVideo');
      frame.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    items.forEach((li) => {
      const onClick = () => go(li);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          go(li);
        }
      };
      li.addEventListener('click', onClick);
      li.addEventListener('keydown', onKey);
      cleanups.push(() => {
        li.removeEventListener('click', onClick);
        li.removeEventListener('keydown', onKey);
      });
    });

    const pill = root.querySelector<HTMLElement>('.pill');
    const cta = root.querySelector<HTMLElement>('.cta');
    if (pill && cta && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(([e]) => pill.classList.toggle('off', e.isIntersecting));
      io.observe(cta);
      cleanups.push(() => io.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return <SaWatchStyles />;
}
