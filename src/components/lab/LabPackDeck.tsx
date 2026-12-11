"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type DeckPack = { slug: string; name: string; desc: string; img: string; alt: string; credit: string; ask: string; titleHref?: string; pending?: string };

/**
 * Three photographic cards with their own "Pedir presupuesto" button (→ contact form with ?pack=<slug>).
 * Desktop: three equal columns. Mobile: one card in focus with the next one peeking, touch swipe, three dots.
 */
export function LabPackDeck({ packs, label, ctaLabel, dotsLabel }: { packs: DeckPack[]; label: string; ctaLabel: string; dotsLabel: string }) {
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
    const li = ul.children[k] as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ul.scrollTo({ left: li.offsetLeft - ul.offsetLeft - parseFloat(getComputedStyle(ul).paddingLeft), behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div className="ld-wrap">
      <ul className="ld-cards" ref={ref} aria-label={label}>
        {packs.map((p, k) => (
          <li key={p.slug} className="ld-card" aria-label={`${k + 1} / ${n}`}>
            {p.pending ? (
              <span className="ld-pending" role="img" aria-label={p.pending}>
                <span>{p.pending}</span>
                <small className="t-mono">{p.credit}</small>
              </span>
            ) : (
              <>
                <Image src={p.img} alt={p.alt} fill sizes="(min-width: 861px) 31vw, 78vw" quality={82} className="object-cover" />
                <span className="lb-credit t-mono">{p.credit}</span>
              </>
            )}
            <div className="ld-txt">
              <h3 className="t-credit">{p.titleHref ? <Link href={p.titleHref}>{p.name}</Link> : p.name}</h3>
              <p>{p.desc}</p>
              <Link href={p.ask} className="cta-slab cta-slab--block ld-cta" data-track="pack-budget-cta" data-pack={p.slug}>
                <span>{ctaLabel}</span>
                <span aria-hidden>→</span>
                <span className="sr-only"> — {p.name}</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <div className="ld-dots" role="group" aria-label={dotsLabel}>
        {packs.map((p, k) => (
          <button key={p.slug} type="button" aria-current={k === i ? "true" : undefined} aria-label={p.name} onClick={() => go(k)} />
        ))}
      </div>
    </div>
  );
}
