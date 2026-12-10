"use client";

import { useEffect, useRef, useState } from "react";
import type { EMedia, EProject } from "./e-data";
import { Loop } from "./ui";

function M({ m }: { m: EMedia }) {
  if (m.kind === "pending")
    return (
      <span className="lab-asset" style={{ aspectRatio: m.ratio }}>
        MATERIAL PENDIENTE<br />
        {m.what}
      </span>
    );
  return (
    <span className="e-m" style={{ aspectRatio: m.ratio }}>
      {m.kind === "loop" ? <Loop poster={m.poster} src={m.src} alt={m.alt} /> : <Loop poster={m.src} alt={m.alt} />}
    </span>
  );
}

/**
 * Index of five projects + dynamic viewer. Each project brings its own composition and accent colour.
 * The index shows a thumbnail of every project, so the other four are visible without interacting.
 */
export function Viewer({ projects }: { projects: EProject[] }) {
  const [i, setI] = useState(0);
  const p = projects[i];
  const n = projects.length;
  const pad = (x: number) => String(x).padStart(2, "0");
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const next = projects[(i + 1) % n];
  const idx = useRef<HTMLOListElement>(null);
  const touch = useRef<number | null>(null);
  // Mobile: the index is a horizontal strip; keep the active project visible without moving the page.
  useEffect(() => {
    const ol = idx.current;
    const b = ol?.querySelectorAll("button")[i];
    if (!ol || !b || ol.scrollWidth <= ol.clientWidth) return;
    const o = ol.getBoundingClientRect();
    const r = b.getBoundingClientRect();
    if (r.left >= o.left && r.right <= o.right) return; // already fully visible: never fight the user's own scroll
    ol.scrollTo({ left: ol.scrollLeft + (r.left - o.left) - 16, behavior: "smooth" });
  }, [i]);
  return (
    <div className="e-viewer" style={{ ["--pc" as string]: p.accent }}>
      <div className="e-index-wrap">
        <p className="e-index-h">
          <b>{n} proyectos</b>
          <span>Elige uno para verlo</span>
        </p>
        <ol className="e-index" aria-label="Proyectos" ref={idx}>
          {projects.map((x, k) => (
            <li key={x.slug} style={{ ["--pc" as string]: x.accent }}>
              <button type="button" aria-current={k === i ? "true" : undefined} onClick={() => setI(k)} onMouseEnter={() => setI(k)} onFocus={() => setI(k)}>
                {/* eslint-disable-next-line @next/next/no-img-element -- lab prototype */}
                <img src={x.thumb} alt="" loading="lazy" />
                <span className="e-ix-n">{pad(k + 1)}</span>
                <span className="e-ix-c">{x.client}</span>
                <span className="e-ix-s">{x.short}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div
        className="e-stage"
        aria-live="polite"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const x0 = touch.current;
          touch.current = null;
          if (x0 == null) return;
          const dx = e.changedTouches[0].clientX - x0;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        }}
      >
        <div key={p.slug} className={`e-comp e-${p.layout}`}>
          {p.media.map((m, k) => (
            <M key={k} m={m} />
          ))}
        </div>
        {/* Mobile only: arrows over the images, as in the mobile mockup */}
        <button type="button" className="e-ov e-ov-prev" onClick={() => go(-1)} aria-label="Proyecto anterior">←</button>
        <button type="button" className="e-ov e-ov-next" onClick={() => go(1)} aria-label={`Proyecto siguiente: ${next.client}`}>→</button>
      </div>
      <div className="e-info">
        <p className="e-count">
          <b>{pad(i + 1)}</b> / {pad(n)}
        </p>
        <h3>{p.client}</h3>
        <p className="e-kicker">{p.kicker}</p>
        <p className="e-title">{p.title}</p>
        {p.tags.length > 0 && (
          <ul className="e-tags">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <ul className="e-facts">
          {p.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        {p.link && (
          <a className="e-more" href={p.link} target="_blank" rel="noopener">
            Ver proyecto →
          </a>
        )}
        {p.note && <p className="lab-pending e-note">{p.note}</p>}
        <p className="e-src">Fuente: {p.source}</p>
        <div className="e-arrows">
          <button type="button" onClick={() => go(-1)} aria-label="Proyecto anterior">
            ←
          </button>
          <button type="button" className="e-next" onClick={() => go(1)} aria-label={`Proyecto siguiente: ${next.client}`}>
            <span>Siguiente</span>
            <b>{next.client}</b>
            <i aria-hidden>→</i>
          </button>
        </div>
      </div>
    </div>
  );
}

/** Showreel: poster until asked, then plays with controls. While provisional, a badge stays on top. */
export function Showreel({ poster, mp4, label, badge }: { poster: string; mp4: string; label: string; badge?: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="e-reel-media">
      {on ? (
        <video src={mp4} poster={poster} controls autoPlay muted playsInline />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={label}>
          {/* eslint-disable-next-line @next/next/no-img-element -- lab prototype */}
          <img src={poster} alt="" />
          <span className="e-play">
            <span aria-hidden>▶</span>
            {label}
          </span>
        </button>
      )}
      {badge && (
        <span className="e-badge">
          <span className="e-badge-l">{badge}</span>
          <span className="e-badge-s">Provisional</span>
        </span>
      )}
    </div>
  );
}
