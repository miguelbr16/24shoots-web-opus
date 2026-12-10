"use client";

import Link from "next/link";
import { useState } from "react";

export type PackCol = { slug: string; name: string; forWhom: string; badge?: string; href: string };
export type PackRow = { label: string; has: ("yes" | "no" | "opt")[] };
export type PackLabels = { tabs: string; ask: string; yes: string; no: string; opt: string };

/**
 * One comparison instead of cards + table that said the same thing twice.
 * Desktop: three pack columns side by side. Mobile: a selector, one pack at a time, same list.
 */
export function PackCompare({ packs, rows, labels }: { packs: PackCol[]; rows: PackRow[]; labels: PackLabels }) {
  const [sel, setSel] = useState(0);
  return (
    <div className={`pk pk--sel-${sel}`}>
      <div className="pk-tabs" role="tablist" aria-label={labels.tabs}>
        {packs.map((p, i) => (
          <button key={p.slug} type="button" role="tab" id={`pk-tab-${i}`} aria-selected={sel === i} aria-controls="pk-grid" onClick={() => setSel(i)}>
            {p.name}
          </button>
        ))}
      </div>
      <div className="pk-grid" id="pk-grid" role="table" aria-labelledby={`pk-tab-${sel}`}>
        <div className="pk-row pk-head" role="row">
          <span className="pk-corner" role="columnheader" />
          {packs.map((p, i) => (
            <div key={p.slug} className="pk-col" data-p={i} role="columnheader" id={p.slug}>
              {p.badge && <span className="pk-badge">{p.badge}</span>}
              <h2 className="t-credit">{p.name}</h2>
              <p>{p.forWhom}</p>
            </div>
          ))}
        </div>
        {rows.map((r) => (
          <div key={r.label} className="pk-row" role="row">
            <span className="pk-label" role="rowheader">{r.label}</span>
            {r.has.map((v, i) => (
              <span key={i} className="pk-cell" data-p={i} data-v={v} role="cell">
                {v === "yes" && (
                  <>
                    <span className="pk-yes" aria-hidden>✓</span>
                    <span className="sr-only">{labels.yes}</span>
                  </>
                )}
                {v === "opt" && <span className="pk-opt">{labels.opt}</span>}
                {v === "no" && (
                  <>
                    <span aria-hidden>—</span>
                    <span className="sr-only">{labels.no}</span>
                  </>
                )}
              </span>
            ))}
          </div>
        ))}
        <div className="pk-row pk-foot" role="row">
          <span className="pk-corner" role="cell" />
          {packs.map((p, i) => (
            <div key={p.slug} className="pk-cta" data-p={i} role="cell">
              <Link href={p.href} className={`cta-slab cta-slab--block ${i === 0 ? "" : "cta-slab--ghost"}`} data-track="cta" data-cta={`pack-${p.slug}`} data-location="packs">
                <span>{labels.ask}</span>
                <span aria-hidden>→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
