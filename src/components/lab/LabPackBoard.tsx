"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type BoardPack = {
  slug: string;
  name: string;
  forWhom: string;
  img: string;
  imgAlt: string;
  credit: string;
  href: string;
  detail: string;
  rows: ("yes" | "no" | "opt")[];
};
export type BoardLabels = {
  rows: string[];
  ask: string;
  more: string;
  yes: string;
  no: string;
  opt: string;
  list: string;
  prev: string;
  next: string;
  photoNote: string;
};

/**
 * Three packs, one comparison. Each pack is a photographic card whose lower half IS its column of the
 * comparison, so nothing is listed twice. Desktop: three equal columns on a shared row grid (subgrid).
 * Mobile: the same cards in a touch carousel, one per screen.
 */
export function LabPackBoard({ packs, labels }: { packs: BoardPack[]; labels: BoardLabels }) {
  const ref = useRef<HTMLUListElement>(null);
  const [i, setI] = useState(0);
  const n = packs.length;

  useEffect(() => {
    const ul = ref.current;
    if (!ul) return;
    const onScroll = () => setI(Math.min(n - 1, Math.max(0, Math.round(ul.scrollLeft / (ul.scrollWidth / n)))));
    ul.addEventListener("scroll", onScroll, { passive: true });
    return () => ul.removeEventListener("scroll", onScroll);
  }, [n]);

  const go = (k: number) => {
    const ul = ref.current;
    if (!ul) return;
    const t = Math.min(n - 1, Math.max(0, k));
    const li = ul.children[t] as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ul.scrollTo({ left: li.offsetLeft - ul.offsetLeft - parseFloat(getComputedStyle(ul).paddingLeft), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="lb-board">
      <ul className="lb-cards" ref={ref} aria-label={labels.list}>
        {packs.map((p, k) => (
          <li key={p.slug} className="lb-card" aria-label={`${k + 1} / ${n}`}>
            <div className="lb-photo">
              <Image src={p.img} alt={p.imgAlt} fill sizes="(min-width: 861px) 30vw, 84vw" quality={82} className="object-cover" />
              <span className="lb-credit t-mono">{p.credit}</span>
            </div>
            <div className="lb-head">
              <h3 className="t-credit">{p.name}</h3>
              <p>{p.forWhom}</p>
            </div>
            {labels.rows.map((label, r) => (
              <div key={label} className="lb-row" data-has={p.rows[r]}>
                <span>{label}</span>
                <span className="lb-mark" role="img" aria-label={p.rows[r] === "yes" ? labels.yes : p.rows[r] === "opt" ? labels.opt : labels.no}>
                  {p.rows[r] === "yes" ? "✓" : p.rows[r] === "opt" ? labels.opt : "—"}
                </span>
              </div>
            ))}
            <div className="lb-foot">
              <Link href={p.href} className="cta-slab cta-slab--block" data-track="pack-cta" data-pack={p.slug}>
                <span>{labels.ask}</span>
                <span aria-hidden>→</span>
              </Link>
              <Link href={p.detail} className="lb-more t-mono">
                {labels.more} <span className="sr-only">{p.name}</span> →
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" className="lb-nav lb-nav-prev" onClick={() => go(i - 1)} disabled={i === 0} aria-label={labels.prev}>
        ←
      </button>
      <button type="button" className="lb-nav lb-nav-next" onClick={() => go(i + 1)} disabled={i === n - 1} aria-label={labels.next}>
        →
      </button>
      <div className="lb-dots">
        {packs.map((p, k) => (
          <button key={p.slug} type="button" aria-current={k === i ? "true" : undefined} aria-label={p.name} onClick={() => go(k)} />
        ))}
      </div>
    </div>
  );
}
