'use client';

import { useState } from 'react';

/**
 * T-003 — the hub's featured Straight Answers video: the thumbnail with a play button (the
 * prototype's `#sa-feat`), and the YouTube player only once it is clicked, so the hub loads no
 * third-party frame until someone asks for the video. The watch page keeps its own player.
 */
export default function HubVideoPlayer({
  videoId,
  title,
  image,
  label,
}: {
  videoId: string;
  title: string;
  image: string;
  label: string;
}) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <div className="khh-player">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button
      type="button"
      className="khh-player khh-play"
      aria-label={label}
      onClick={() => setPlaying(true)}
      style={image ? { backgroundImage: `url(${JSON.stringify(image)})` } : undefined}
    />
  );
}
