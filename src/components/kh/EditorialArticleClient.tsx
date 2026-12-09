'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import type { EditorialVariant } from '@/components/kh/EditorialArticleTemplate';

// Brief 233 (gotcha 25): each design's stylesheet, code-split — a dynamic import from THIS client
// component puts the CSS in an async chunk linked only when that variant renders.
const ArticleE2Styles = dynamic(() => import('./ArticleE2Styles'));
const ArticleP2Styles = dynamic(() => import('./ArticleP2Styles'));

/**
 * Brief 233 — the E2 / P2 behaviours, ported from the prototypes' inline scripts. Renders only the
 * code-split stylesheet. Everything is looked up inside the template root and torn down on unmount.
 *
 *  1. TOC active section (P2's desktop TOC): the last heading past 30% of the viewport.
 *  2. Call bar / pill: shows once the masthead has left the viewport; hidden (`cb-hide`) while the
 *     final CTA — which repeats the call — is on screen (E2's script; P2's CSS has no rule for it).
 *  3. P2 checklist: ticks saved in localStorage under `storageKey` (this browser only).
 */
export default function EditorialArticleClient({ variant, storageKey }: { variant: EditorialVariant; storageKey: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(variant === 'p2' ? '.article-p2' : '.article-e2');
    if (!root) return;
    root.dataset.js = 'true';
    const cleanups: (() => void)[] = [];

    const list = root.querySelector<HTMLOListElement>('#toc');
    if (list) {
      const links = Array.from(list.querySelectorAll<HTMLAnchorElement>('a'));
      const heads = links
        .map((a) => {
          const id = (a.getAttribute('href') ?? '').slice(1);
          return id ? root.querySelector<HTMLElement>(`[id="${CSS.escape(id)}"]`) : null;
        })
        .filter((h): h is HTMLElement => h !== null);
      const set = (id: string) => {
        links.forEach((a) => {
          const on = a.getAttribute('href') === '#' + id;
          a.setAttribute('aria-current', String(on));
          if (on) {
            list.style.setProperty('--y', a.offsetTop + 'px');
            list.style.setProperty('--h', a.offsetHeight + 'px');
          }
        });
      };
      let tick = false;
      let raf = 0;
      const update = () => {
        tick = false;
        if (!heads.length) return;
        const y = window.innerHeight * 0.3;
        let cur = heads[0];
        for (const h of heads) if (h.getBoundingClientRect().top <= y) cur = h;
        set(cur.id);
      };
      const onScroll = () => {
        if (!tick) {
          tick = true;
          raf = requestAnimationFrame(update);
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', update);
      update();
      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', update);
        cancelAnimationFrame(raf);
      });
    }

    const callbar = root.querySelector<HTMLElement>('#callbar');
    const masthead = root.querySelector<HTMLElement>('.masthead');
    const finalCta = root.querySelector<HTMLElement>('.final-cta');
    if (callbar && 'IntersectionObserver' in window) {
      if (masthead) {
        const io = new IntersectionObserver(([e]) => {
          callbar.dataset.show = String(!e.isIntersecting);
        });
        io.observe(masthead);
        cleanups.push(() => io.disconnect());
      }
      if (finalCta) {
        const io = new IntersectionObserver(([e]) => callbar.classList.toggle('cb-hide', e.isIntersecting));
        io.observe(finalCta);
        cleanups.push(() => io.disconnect());
      }
    }

    root.querySelectorAll<HTMLElement>('[data-checklist]').forEach((box) => {
      const key = `${storageKey}-${box.dataset.checklist ?? ''}`;
      let state: Record<string, boolean> = {};
      try {
        state = JSON.parse(window.localStorage.getItem(key) || '{}') as Record<string, boolean>;
      } catch {
        state = {};
      }
      const inputs = Array.from(box.querySelectorAll<HTMLInputElement>('input[data-ck]'));
      const count = box.querySelector<HTMLElement>('[data-ck-count]');
      const upd = () => {
        if (count) count.textContent = String(inputs.filter((b) => b.checked).length);
      };
      inputs.forEach((b) => {
        b.checked = !!state[b.dataset.ck ?? ''];
        const onChange = () => {
          state[b.dataset.ck ?? ''] = b.checked;
          try {
            window.localStorage.setItem(key, JSON.stringify(state));
          } catch {
            /* private mode: ticks just aren't saved */
          }
          upd();
        };
        b.addEventListener('change', onChange);
        cleanups.push(() => b.removeEventListener('change', onChange));
      });
      upd();
    });

    return () => cleanups.forEach((fn) => fn());
  }, [variant, storageKey]);

  return variant === 'p2' ? <ArticleP2Styles /> : <ArticleE2Styles />;
}
