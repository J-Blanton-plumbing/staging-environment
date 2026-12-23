'use client';

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import dynamic from 'next/dynamic';

// Code-split so the stylesheet is linked on these routes only (the CityHubStyles pattern).
const ServicePageStyles = dynamic(() => import('./ServicePageStyles'));

const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * T-036 — the root of a general service page, and the port of the approved mockups' scripts. Scoped to
 * THIS element and torn down on unmount:
 *   1. FAQ accordion (height + fade) and the clipped one-and-a-half-line answer preview
 *   2. content images fade in; review cards reveal on scroll
 *   3. `.svp-fold` sections open when a link or the URL hash points inside them
 *   4. `.acc-btn` accordions (Residential Plumbing)
 *   5. the "What's going on at home?" service finder (/services)
 */
export default function ServicePageRoot({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cleanups: Array<() => void> = [];
    const listen = (target: EventTarget, type: string, fn: (e: Event) => void) => {
      target.addEventListener(type, fn);
      cleanups.push(() => target.removeEventListener(type, fn));
    };
    const all = <T extends Element = HTMLElement>(sel: string, from: Element = root) => Array.from(from.querySelectorAll<T>(sel));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    root.classList.add('js');
    cleanups.push(() => root.classList.remove('js'));

    // 1. FAQ accordion.
    const toggleFaq = (btn: Element) => {
      const item = btn.closest('.faq-item2');
      const panel = item?.querySelector<HTMLElement>('.faq-panel');
      if (!item || !panel) return;
      const from = panel.getBoundingClientRect().height;
      panel.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      panel.querySelector(open ? '.faq-full' : '.faq-preview')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: EASE });
      if (reduce) return;
      const to = panel.getBoundingClientRect().height;
      panel.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: 220, easing: EASE });
    };
    const previews = all('.faq-preview').map((el) => ({ el, full: (el.textContent ?? '').trim() }));
    const canvas = previews.length ? document.createElement('canvas').getContext('2d') : null;
    const clip = () => {
      if (!canvas) return;
      previews.forEach(({ el, full }) => {
        const cs = getComputedStyle(el);
        canvas.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const max = el.clientWidth * 1.5;
        if (!max) return;
        let out = '';
        for (const word of full.split(' ')) {
          const next = out ? `${out} ${word}` : word;
          if (canvas.measureText(`${next}…`).width > max) break;
          out = next;
        }
        el.textContent = `${out.replace(/[\s,.;:!?—-]+$/, '')}…`;
        el.classList.add('is-clipped');
      });
    };
    clip();
    listen(window, 'resize', clip);
    let alive = true;
    document.fonts?.ready.then(() => { if (alive) clip(); });
    cleanups.push(() => { alive = false; });

    // 2. Images and review cards.
    all<HTMLImageElement>('img.pv-img').forEach((img) => {
      const done = () => img.classList.add('is-loaded');
      if (img.complete && img.naturalWidth) done();
      else { listen(img, 'load', done); listen(img, 'error', done); }
    });
    const reveals = all('.pv-reveal');
    if (reduce || !('IntersectionObserver' in window)) reveals.forEach((el) => el.classList.add('pv-in'));
    else if (reveals.length) {
      const io = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('pv-in');
          io.unobserve(en.target);
        }),
        { threshold: 0.3 }
      );
      reveals.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // 3. Folded sections.
    const openFold = (id: string): HTMLElement | null => {
      const target = id ? document.getElementById(id) : null;
      const fold = target && root.contains(target) ? target.closest<HTMLDetailsElement>('details.svp-fold') : null;
      if (!fold || fold.open) return null;
      fold.open = true;
      return target;
    };
    const onHash = () => openFold(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
    onHash();
    listen(window, 'hashchange', onHash);

    // 4–5. One delegated click listener for the page's own controls.
    const finder = root.querySelector<HTMLElement>('[data-hub]');
    const paint = finder ? wireFinder(finder, all, reduce) : null;
    listen(root, 'click', (e) => {
      const el = e.target as Element | null;
      const faq = el?.closest('.faq-q');
      if (faq) return toggleFaq(faq);
      const acc = el?.closest('.acc-btn');
      if (acc) {
        const wasOpen = acc.getAttribute('aria-expanded') === 'true';
        acc.setAttribute('aria-expanded', String(!wasOpen));
        const chev = acc.querySelector('.acc-chev');
        if (chev) chev.textContent = wasOpen ? '+' : '−';
        const panel = document.getElementById(acc.getAttribute('aria-controls') ?? '');
        if (panel) panel.hidden = wasOpen;
        return;
      }
      const link = el?.closest('a[href^="#"]');
      if (link) { openFold((link.getAttribute('href') ?? '').slice(1)); return; }
      const chip = el?.closest<HTMLElement>('[data-match]');
      if (chip && paint) return paint(chip.getAttribute('aria-pressed') === 'true' ? null : chip);
      if (finder && paint && el?.closest('[data-reset]')) {
        const pressed = finder.querySelector<HTMLElement>('[data-match][aria-pressed="true"]');
        const status = finder.querySelector<HTMLElement>('[data-status]');
        paint(null);
        (status?.offsetParent ? status : pressed)?.focus({ preventScroll: true });
      }
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div id="service-page-v3" ref={ref} className={className}>
      <ServicePageStyles />
      {children}
    </div>
  );
}

/**
 * The service finder: every service is in the HTML; picking a chip marks the matches, moves the group
 * that answers best to the front and loads the matches' photos. Returns the "show this chip" function.
 */
function wireFinder(
  hub: HTMLElement,
  all: <T extends Element = HTMLElement>(sel: string, from?: Element) => T[],
  reduce: boolean
): (chip: HTMLElement | null) => void {
  const chips = all('[data-match]', hub);
  const items = all('li[data-slug]', hub);
  const groups = all('[data-group]', hub);
  const homes = groups.map((g) => g.parentNode as HTMLElement);
  const host = hub.querySelector<HTMLElement>('.hub-cols') ?? homes[0];
  const result = hub.querySelector<HTMLElement>('[data-result]')!;
  const status = hub.querySelector<HTMLElement>('[data-status]')!;
  const reset = hub.querySelector<HTMLElement>('[data-reset]')!;
  const gas = hub.querySelector<HTMLElement>('[data-gas-note]')!;
  const box = hub.querySelector<HTMLElement>('[data-res]')!;
  gas.hidden = true;
  status.tabIndex = -1;

  return (chip) => {
    const match = chip?.dataset.match?.split(' ') ?? [];
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    items.forEach((li) => {
      const slug = li.dataset.slug ?? '';
      li.classList.toggle('is-match', match.includes(slug));
      li.classList.toggle('is-first', slug === match[0]);
      const photo = li.querySelector<HTMLElement>('.hub-foto');
      if (match.includes(slug) && photo && !photo.firstChild) {
        const img = new Image(960, 720);
        img.alt = '';
        img.src = photo.dataset.foto ?? '';
        photo.appendChild(img);
      }
    });
    groups.forEach((g) => g.classList.toggle('has-match', !!g.querySelector('.is-match')));
    hub.classList.toggle('is-filtered', !!chip);
    box.toggleAttribute('data-odd', match.length % 2 === 1);

    if (!match.length) groups.forEach((g, i) => homes[i].appendChild(g));
    else {
      const rank = (g: HTMLElement) => Math.min(...all('li[data-slug]', g).map((li) => (match.indexOf(li.dataset.slug ?? '') + 100) % 100));
      [...groups].sort((a, b) => rank(a) - rank(b)).forEach((g) => host.appendChild(g));
    }

    gas.hidden = !chip?.hasAttribute('data-gas');
    reset.hidden = !chip;
    const n = items.filter((li) => li.classList.contains('is-match')).length;
    status.textContent = chip ? `Showing ${n}${n === 1 ? ' service' : ' services'} for “${chip.dataset.label}”.` : 'Showing all services.';
    if (chip) {
      const top = result.getBoundingClientRect().top;
      if (top < 200 || top > window.innerHeight * 0.4) result.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  };
}
