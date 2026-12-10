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

type WorkRow = Row & {
  key: string;
  format: "vertical" | "horizontal";
  stills: string[];
  facts: { k: string; v: string; pending?: string }[];
  summary?: string;
};

function Slate({ x }: { x: WorkRow }) {
  return (
    <div className="c-claq">
      {x.facts.map((q) => (
        <div key={q.k}>
          <small>{q.k}</small>
          <span>
            {q.v}
            {q.pending && <span className="lab-pending">{q.pending}</span>}
          </span>
        </div>
      ))}
    </div>
  );
}

function Media({ x }: { x: WorkRow }) {
  return x.format === "vertical" ? (
    <div className="wi-v">
      <Loop key={x.slug} poster={x.poster} src={x.loop} alt={`${x.client}: ${x.title}`} />
      {x.stills.slice(0, 2).map((s) => (
        <Loop key={s} poster={s} alt={`${x.client}, fotograma`} />
      ))}
    </div>
  ) : (
    <div className="wi-h">
      <Loop key={x.slug} poster={x.poster} src={x.loop} alt={`${x.client}: ${x.title}`} />
    </div>
  );
}

/**
 * C · Trabajo: a cutting-room index. One big viewer (the active project, with its slate)
 * beside a numbered list; territory tabs filter the list. On phones the active row opens in place.
 */
export function WorkIndex({ rows, tabs }: { rows: WorkRow[]; tabs: { key: string; label: string }[] }) {
  const [f, setF] = useState("all");
  const list = rows.filter((r) => f === "all" || r.key === f);
  const [slug, setSlug] = useState(rows[0].slug);
  const r = list.find((x) => x.slug === slug) ?? list[0];
  const n = list.indexOf(r);
  return (
    <div className="wi">
      <div className="c-filter" role="tablist" aria-label="Filtrar por territorio">
        {tabs.map((t) => (
          <button key={t.key} type="button" role="tab" aria-selected={f === t.key} className={f === t.key ? "on" : ""} onClick={() => setF(t.key)}>
            {t.label}
            <span className="n">{t.key === "all" ? rows.length : rows.filter((x) => x.key === t.key).length}</span>
          </button>
        ))}
      </div>
      <div className="wi-grid">
        <div className="wi-view">
          <div className="wi-screen">
            <Media x={r} />
            <span className="tcode">
              {String(n + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")} · {r.terr} · {r.format === "vertical" ? "vertical" : "película"}
            </span>
          </div>
          <div className="wi-info">
            <h2 className="cx">{r.client}</h2>
            <p className="wi-t">{r.title}</p>
            <Slate x={r} />
            {r.summary && <p className="wi-sum">{r.summary}</p>}
          </div>
        </div>
        <ol className="wi-list">
          {list.map((x, i) => (
            <li key={x.slug} className={x.slug === r.slug ? "on" : ""}>
              <button type="button" onMouseEnter={() => setSlug(x.slug)} onFocus={() => setSlug(x.slug)} onClick={() => setSlug(x.slug)} aria-expanded={x.slug === r.slug}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="cl">{x.client}</span>
                  <span className="sub">{x.title}</span>
                </span>
                <span className="ter">
                  {x.terr}
                  <br />
                  {x.format === "vertical" ? "Vertical · redes" : "Película · 16:9"}
                </span>
              </button>
              {x.slug === r.slug && (
                <div className="wi-open">
                  <Media x={x} />
                  <Slate x={x} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
