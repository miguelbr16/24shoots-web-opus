"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type TallPack = { slug: string; name: string; short: string; desc: string; img: string; alt: string; credit: string; detail: string };
export type TallLabels = { list: string; more: string; prev: string; next: string };

/** Three tall photographic cards. Desktop: equal columns. Mobile: tabs + touch carousel, one card per screen. */
export function LabPackCards({ packs, labels }: { packs: TallPack[]; labels: TallLabels }) {
  const ref = useRef<HTMLUListElement>(null);
  const [i, setI] = useState(0);
  const n = packs.length;
  useEffect(() => {
    const ul = ref.current;
    if (!ul) return;
    const on = () => setI(Math.min(n - 1, Math.max(0, Math.round(ul.scrollLeft / (ul.scrollWidth / n)))));
    ul.addEventListener("scroll", on, { passive: true });
    return () => ul.removeEventListener("scroll", on);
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
    <div className="lc-wrap">
      <div className="lc-tabs" role="tablist" aria-label={labels.list}>
        {packs.map((p, k) => (
          <button key={p.slug} type="button" role="tab" aria-selected={k === i} onClick={() => go(k)}>
            {p.short}
          </button>
        ))}
      </div>
      <ul className="lc-cards" ref={ref} aria-label={labels.list}>
        {packs.map((p, k) => (
          <li key={p.slug} className="lc-card" aria-label={`${k + 1} / ${n}`}>
            <Image src={p.img} alt={p.alt} fill sizes="(min-width: 861px) 31vw, 86vw" quality={82} className="object-cover" />
            <span className="lb-credit t-mono">{p.credit}</span>
            <div className="lc-txt">
              <h3 className="t-credit">
                <Link href={p.detail}>{p.name}</Link>
              </h3>
              <p>{p.desc}</p>
              <Link href={p.detail} className="lc-more t-mono">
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
