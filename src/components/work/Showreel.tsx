"use client";

import Image from "next/image";
import { useState } from "react";

/** Poster until asked, then plays with controls. While the montage is provisional a badge stays on top of it. */
export function Showreel({ poster, mp4, label, badge, badgeShort }: { poster: string; mp4: string; label: string; badge?: string; badgeShort?: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="wk-reel-media">
      {on ? (
        <video src={mp4} poster={poster} controls autoPlay muted playsInline />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={label}>
          <Image src={poster} alt="" fill sizes="(min-width: 861px) 66vw, 50vw" quality={82} className="object-cover" />
          <span className="wk-play">
            <span aria-hidden>▶</span>
            {label}
          </span>
        </button>
      )}
      {badge && (
        <span className="wk-badge">
          <span className="wk-badge-l">{badge}</span>
          <span className="wk-badge-s">{badgeShort ?? badge}</span>
        </span>
      )}
    </div>
  );
}
