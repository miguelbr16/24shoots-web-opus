"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type MethodStep = { n: string; k: string; d: string; img: string };
export type MethodLabels = { list: string; prev: string; next: string; ref: string; goTo: string[] };

/**
 * Method in four phases.
 * Desktop: four photographic blocks side by side. Mobile: a carousel, one phase at a time, native swipe,
 * arrows over the photo and dots. The same list serves both; CSS decides.
 */
export function MethodCarousel({ steps, labels }: { steps: MethodStep[]; labels: MethodLabels }) {
  const ref = useRef<HTMLOListElement>(null);
  const [i, setI] = useState(0);
  const n = steps.length;

  useEffect(() => {
    const ol = ref.current;
    if (!ol) return;
    const onScroll = () => {
      setI(Math.min(n - 1, Math.max(0, Math.round(ol.scrollLeft / (ol.scrollWidth / n)))));
    };
    ol.addEventListener("scroll", onScroll, { passive: true });
    return () => ol.removeEventListener("scroll", onScroll);
  }, [n]);

  const go = (k: number) => {
    const ol = ref.current;
    if (!ol) return;
    const t = Math.min(n - 1, Math.max(0, k));
    const li = ol.children[t] as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ol.scrollTo({ left: li.offsetLeft - ol.offsetLeft - parseFloat(getComputedStyle(ol).paddingLeft), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="sd-carousel">
      <ol className="sd-steps" ref={ref} aria-label={labels.list}>
        {steps.map((s, k) => (
          <li key={s.k} aria-label={`${k + 1} / ${n}`}>
            <article className="sd-step">
              <div className="sd-step-img">
                <Image src={s.img} alt="" fill sizes="(min-width: 1100px) 24vw, (min-width: 861px) 46vw, 92vw" quality={70} className="object-cover" />
                <span className="sd-ref">{labels.ref}</span>
              </div>
              <div className="sd-step-txt">
                <span className="sd-step-n" aria-hidden>
                  {s.n}
                </span>
                <h3 className="t-credit">{s.k}</h3>
                <p>{s.d}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
      <button type="button" className="sd-nav sd-nav-prev" onClick={() => go(i - 1)} disabled={i === 0} aria-label={labels.prev}>
        ←
      </button>
      <button type="button" className="sd-nav sd-nav-next" onClick={() => go(i + 1)} disabled={i === n - 1} aria-label={labels.next}>
        →
      </button>
      <div className="sd-dots">
        {steps.map((s, k) => (
          <button key={s.k} type="button" aria-current={k === i ? "true" : undefined} aria-label={labels.goTo[k]} onClick={() => go(k)} />
        ))}
      </div>
    </div>
  );
}
