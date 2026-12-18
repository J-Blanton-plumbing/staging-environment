'use client';

import { useEffect, useRef, useState } from 'react';

const DESKTOP_SRC = '/videos/homepage-hero-desktop.webm';
const MOBILE_SRC = '/videos/homepage-hero-mobile.webm';
// Homepage mobile breakpoint — matches the hero's max-[780px] Tailwind variants
// and the legacy home.css 780px media query.
const MOBILE_QUERY = '(max-width: 780px)';

/**
 * Homepage hero video with desktop/mobile source switching (Brief 125).
 *
 * The src is chosen client-side via matchMedia instead of rendering two
 * <video> elements toggled by CSS: a display:none video with `autoplay`
 * still downloads its source, so the CSS approach double-fetches on every
 * device. Server-side this renders poster-only (no src), which keeps the
 * poster as the fast first paint; the correct file streams in on hydration.
 */
export default function HomeHeroVideo({
  desktopSrc = DESKTOP_SRC,
  mobileSrc = MOBILE_SRC,
  desktopMp4,
  mobileMp4,
  poster = '/images/hero-poster.webp',
  className,
  scrim = true,
}: {
  /** Brief 219: the two sources and the poster, from /admin/home. */
  desktopSrc?: string;
  mobileSrc?: string;
  /**
   * T-002: optional H.264 MP4 twins of the two sources. When the chosen size has one, the video gets
   * <source> children (WebM first, then MP4) so Safari / iOS, which may not play the WebM, falls back.
   */
  desktopMp4?: string;
  mobileMp4?: string;
  poster?: string;
  /**
   * Brief 220 (Homepage 2026): the <video>'s class instead of the Classic hero's Tailwind classes,
   * and no scrim (the 2026 hero's own overlay does that job). Both optional and absent on Classic, so
   * the Classic hero renders exactly as before.
   */
  className?: string;
  scrim?: boolean;
} = {}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [mp4, setMp4] = useState<string | undefined>(undefined);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_QUERY).matches;
    setSrc(mobile ? mobileSrc : desktopSrc);
    setMp4(mobile ? mobileMp4 : desktopMp4);
  }, [desktopSrc, mobileSrc, desktopMp4, mobileMp4]);

  useEffect(() => {
    // Safety net: src arrives after hydration, and some browsers won't
    // re-evaluate the autoplay attribute on a late-set source.
    if (src) videoRef.current?.play().catch(() => {});
  }, [src]);

  return (
    <>
      <video
        key={mp4 ? `${src}|${mp4}` : undefined}
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={poster}
        src={mp4 ? undefined : (src ?? undefined)}
        onPlaying={() => setPlaying(true)}
        className={className ?? 'absolute inset-0 w-full h-full object-cover z-[1]'}
        aria-hidden={className ? true : undefined}
      >
        {mp4 && src && <source src={src} type="video/webm" />}
        {mp4 && <source src={mp4} type="video/mp4" />}
      </video>
      {/* Legibility scrim replicating the live site's look. The live hero has
          no CSS overlay — its darkness is baked into the old export's color
          grade (measured avg RGB [62,49,50] vs the new export's [121,89,90],
          a uniform ~0.55x neutral multiply). rgba(0,0,0,0.45) reproduces that
          grade on the new footage; Midnight-tinting cannot (it needs
          incompatible per-channel alphas and adds a blue cast the live site
          doesn't have). Gated on `playing` because the poster already carries
          the baked-dark grade — scrimming it too would double-darken first
          paint relative to live. */}
      {scrim && (
        <div
          aria-hidden
          className={`absolute inset-0 z-[1] bg-[rgba(0,0,0,0.45)] pointer-events-none transition-opacity duration-500 ${playing ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </>
  );
}
