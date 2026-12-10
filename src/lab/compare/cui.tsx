"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Loop } from "./ui";

type Row = { slug: string; client: string; title: string; terr: string; kind: string; poster: string; loop?: { webm: string; mp4: string } };

/** C · "Selección": a program-like index; the viewer shows whichever row you point at (tap on phones shows a thumbnail per row). */
export function SelectionIndex({ rows, action }: { rows: Row[]; action: ReactNode }) {
  const [i, setI] = useState(0);
  const r = rows[i];
  return (
    <div className="c-sel">
      <div className="c-viewer" aria-hidden>
        <div className="scr">
          <Loop key={r.slug} poster={r.poster} src={r.loop} />
          <span className="tcode">
            {String(i + 1).padStart(2, "0")} / {String(rows.length).padStart(2, "0")} · {r.terr}
          </span>
        </div>
      </div>
      <div>
        <div className="c-rows">
          {rows.map((x, n) => (
            <button key={x.slug} type="button" className={`c-row ${n === i ? "on" : ""}`} onMouseEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)} aria-pressed={n === i}>
              <span className="th">
                <Loop poster={x.poster} alt="" />
              </span>
              <span className="n">{String(n + 1).padStart(2, "0")}</span>
              <span>
                <span className="cl">{x.client}</span>
                <span className="sub">{x.title}</span>
              </span>
              <span className="ter">
                {x.terr}
                <br />
                {x.kind}
              </span>
            </button>
          ))}
        </div>
        <div style={{ marginTop: "1.6rem" }}>{action}</div>
      </div>
    </div>
  );
}

/** C · Servicios: one territory at a time (tabs), like switching reels. */
export function ReelTabs({ tabs, panels, initial = 0 }: { tabs: { small: string; label: string; id: string }[]; panels: ReactNode[]; initial?: number }) {
  const [i, setI] = useState(initial);
  // Deep links (#brand, #campaigns, #events) open their reel.
  useEffect(() => {
    const sync = () => {
      const n = tabs.findIndex((t) => `#${t.id}` === window.location.hash);
      if (n >= 0) setI(n);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [tabs]);
  return (
    <div className="c-tabs">
      <div role="tablist" aria-label="Territorios">
        {tabs.map((t, n) => (
          <button key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-selected={n === i} aria-controls={`panel-${t.id}`} onClick={() => setI(n)}>
            <small>{t.small}</small>
            <b>{t.label}</b>
          </button>
        ))}
      </div>
      {panels.map((p, n) => (
        <div key={tabs[n].id} id={`panel-${tabs[n].id}`} role="tabpanel" aria-labelledby={`tab-${tabs[n].id}`} hidden={n !== i} className="c-panel">
          {p}
        </div>
      ))}
    </div>
  );
}
