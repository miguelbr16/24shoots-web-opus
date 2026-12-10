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

/** Index of five projects + dynamic viewer. Each project brings its own composition and accent colour. */
export function Viewer({ projects }: { projects: EProject[] }) {
  const [i, setI] = useState(0);
  const p = projects[i];
  const n = projects.length;
  const pad = (x: number) => String(x).padStart(2, "0");
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const idx = useRef<HTMLOListElement>(null);
  // Mobile: the index is a horizontal strip; keep the active project visible without moving the page.
  useEffect(() => {
    const ol = idx.current;
    const b = ol?.querySelectorAll("button")[i];
    if (!ol || !b || ol.scrollWidth <= ol.clientWidth) return;
    ol.scrollTo({ left: b.offsetLeft - ol.offsetLeft - 16, behavior: "smooth" });
  }, [i]);
  return (
    <div className="e-viewer" style={{ ["--pc" as string]: p.accent }}>
      <div className="e-stage" aria-live="polite">
        <div key={p.slug} className={`e-comp e-${p.layout}`}>
          {p.media.map((m, k) => (
            <M key={k} m={m} />
          ))}
        </div>
      </div>
      <div className="e-info">
        <p className="e-count">
          <b>{pad(i + 1)}</b> / {pad(n)}
        </p>
        <h3>{p.client}</h3>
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
        {p.link ? (
          <a className="e-more" href={p.link} target="_blank" rel="noopener">
            Ver proyecto →
          </a>
        ) : null}
        {p.note && <p className="lab-pending e-note">{p.note}</p>}
        <div className="e-arrows">
          <button type="button" onClick={() => go(-1)} aria-label="Proyecto anterior">
            ←
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Proyecto siguiente">
            →
          </button>
        </div>
      </div>
      <ol className="e-index" aria-label="Proyectos" ref={idx}>
        {projects.map((x, k) => (
          <li key={x.slug} style={{ ["--pc" as string]: x.accent }}>
            <button type="button" aria-current={k === i ? "true" : undefined} onClick={() => setI(k)} onMouseEnter={() => setI(k)} onFocus={() => setI(k)}>
              <span>{pad(k + 1)}</span>
              {x.client}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Showreel: poster until asked, then plays with controls. */
export function Showreel({ poster, mp4, label }: { poster: string; mp4: string; label: string }) {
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
    </div>
  );
}
