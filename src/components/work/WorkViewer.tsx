"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PreviewLoop } from "@/components/PreviewLoop";
import type { WMedia, WProject } from "@/content/work-page";

export type WorkViewerLabels = {
  count: string;
  hint: string;
  list: string;
  prev: string;
  next: string;
  view: string;
  nextAria: string[]; // per project: label for "next project: X" (same order as projects, pointing at the following one)
};

function Media({ m }: { m: WMedia }) {
  const poster = m.kind === "loop" ? m.poster : m.src;
  return (
    <span className="wk-m" style={{ aspectRatio: m.ratio }}>
      <Image src={poster} alt={m.alt} fill sizes="(min-width: 1100px) 42vw, (min-width: 861px) 60vw, 92vw" quality={68} className="object-cover" />
      {m.kind === "loop" && <PreviewLoop webm={m.webm} mp4={m.mp4} />}
    </span>
  );
}

/**
 * Index of the five projects plus a viewer. Each project brings its own composition and accent colour.
 * Desktop: index with thumbnails beside the viewer. Mobile: a row of numbered chips, arrows over the images and swipe.
 */
export function WorkViewer({ projects, labels }: { projects: WProject[]; labels: WorkViewerLabels }) {
  const [i, setI] = useState(0);
  const p = projects[i];
  const n = projects.length;
  const pad = (x: number) => String(x).padStart(2, "0");
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const next = projects[(i + 1) % n];
  const idx = useRef<HTMLOListElement>(null);
  const touch = useRef<number | null>(null);

  // Mobile: keep the active chip visible inside the strip without moving the page.
  useEffect(() => {
    const ol = idx.current;
    const b = ol?.querySelectorAll("button")[i];
    if (!ol || !b || ol.scrollWidth <= ol.clientWidth) return;
    const o = ol.getBoundingClientRect();
    const r = b.getBoundingClientRect();
    if (r.left >= o.left && r.right <= o.right) return;
    ol.scrollTo({ left: ol.scrollLeft + (r.left - o.left) - 16, behavior: "smooth" });
  }, [i]);

  return (
    <div className="wk-viewer" style={{ ["--pc" as string]: p.accent }}>
      <div className="wk-index-wrap">
        <p className="wk-index-h">
          <b>{labels.count}</b>
          <span>{labels.hint}</span>
        </p>
        <ol className="wk-index" aria-label={labels.list} ref={idx}>
          {projects.map((x, k) => (
            <li key={x.slug} style={{ ["--pc" as string]: x.accent }}>
              <button type="button" aria-current={k === i ? "true" : undefined} onClick={() => setI(k)} onMouseEnter={() => setI(k)} onFocus={() => setI(k)}>
                <span className="wk-thumb">
                  <Image src={x.thumb} alt="" fill sizes="56px" quality={60} />
                </span>
                <span className="wk-ix-n">{pad(k + 1)}</span>
                <span className="wk-ix-c">{x.client}</span>
                <span className="wk-ix-s">{x.short}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div
        className="wk-stage"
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
        <div key={p.slug} className={`wk-comp wk-${p.layout}`}>
          {p.media.map((m, k) => (
            <Media key={k} m={m} />
          ))}
        </div>
        <button type="button" className="wk-ov wk-ov-prev" onClick={() => go(-1)} aria-label={labels.prev}>
          ←
        </button>
        <button type="button" className="wk-ov wk-ov-next" onClick={() => go(1)} aria-label={labels.nextAria[i]}>
          →
        </button>
      </div>

      <div className="wk-info">
        <p className="wk-count">
          <b>{pad(i + 1)}</b> / {pad(n)}
        </p>
        <h3 className="t-credit">{p.client}</h3>
        <p className="wk-kicker">{p.kicker}</p>
        <p className="wk-title">{p.title}</p>
        {p.tags.length > 0 && (
          <ul className="wk-tags">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <ul className="wk-facts">
          {p.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        {p.link && (
          <Link className="wk-more" href={p.link}>
            {labels.view} →
          </Link>
        )}
        <div className="wk-arrows">
          <button type="button" onClick={() => go(-1)} aria-label={labels.prev}>
            ←
          </button>
          <button type="button" className="wk-next" onClick={() => go(1)} aria-label={labels.nextAria[i]}>
            <span>{labels.next}</span>
            <b>{next.client}</b>
            <i aria-hidden>→</i>
          </button>
        </div>
      </div>
    </div>
  );
}
