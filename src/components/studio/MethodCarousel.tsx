"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type MethodStep = { n: string; k: string; d: string; img: string };
export type MethodLabels = { list: string; goTo: string[] };

/**
 * Method in four phases.
 * Desktop: a progress line with the four numbers above four equal photographic cards.
 * Mobile: numbered tabs on top and a swipeable carousel (next card peeks); tabs, cards and dots stay in sync.
 */
export function MethodCarousel({ steps, labels }: { steps: MethodStep[]; labels: MethodLabels }) {
  const ref = useRef<HTMLOListElement>(null);
  const [i, setI] = useState(0);
  const n = steps.length;

  useEffect(() => {
    const ol = ref.current;
    if (!ol) return;
    const onScroll = () => {
      if (ol.scrollWidth <= ol.clientWidth + 2) return; // desktop: no carousel
      const max = ol.scrollWidth - ol.clientWidth;
      if (ol.scrollLeft >= max - 2) return setI(n - 1);
      const first = ol.children[0] as HTMLElement;
      const step = (ol.children[1] as HTMLElement).offsetLeft - first.offsetLeft;
      setI(Math.min(n - 1, Math.max(0, Math.round(ol.scrollLeft / step))));
    };
    ol.addEventListener("scroll", onScroll, { passive: true });
    return () => ol.removeEventListener("scroll", onScroll);
  }, [n]);

  const go = (k: number) => {
    const ol = ref.current;
    if (!ol || ol.scrollWidth <= ol.clientWidth + 2) return;
    const li = ol.children[k] as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = li.offsetLeft - (ol.children[0] as HTMLElement).offsetLeft;
    ol.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    setI(k);
  };

  return (
    <div className="md">
      <ol className="md-nav" aria-label={labels.list}>
        {steps.map((s, k) => (
          <li key={s.k}>
            <button type="button" className="md-dot" aria-current={k === i ? "true" : undefined} aria-label={labels.goTo[k]} onClick={() => go(k)}>
              {s.n}
            </button>
          </li>
        ))}
      </ol>
      <ol className="md-track" ref={ref}>
        {steps.map((s, k) => (
          <li key={s.k} aria-label={`${k + 1} / ${n}`}>
            <article className="md-card">
              <div className="md-img">
                <Image src={s.img} alt="" fill sizes="(min-width: 1100px) 24vw, (min-width: 861px) 46vw, 82vw" quality={82} className="object-cover" />
              </div>
              <div className="md-txt">
                <span className="md-n" aria-hidden>
                  {s.n}
                </span>
                <h3 className="t-credit">{s.k}</h3>
                <p>{s.d}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
      <div className="md-dots" aria-hidden>
        {steps.map((s, k) => (
          <button key={s.k} type="button" tabIndex={-1} aria-current={k === i ? "true" : undefined} onClick={() => go(k)} />
        ))}
      </div>
    </div>
  );
}
