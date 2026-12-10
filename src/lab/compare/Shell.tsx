"use client";

import { useEffect, useRef, useState } from "react";
import { LAB, PAGES, type PageKey } from "./data";
import type { AShots } from "./a-shots";
import { D_PAGES } from "./d-data";

/** Pages each partial version covers (A, B and C cover all five). */
const only: Partial<Record<V, readonly string[]>> = { d: D_PAGES, e: ["trabajo"] };
const has = (v: V, p: PageKey) => !only[v] || only[v]!.includes(p);

type V = "a" | "b" | "c" | "d" | "e";
type D = "desk" | "mob";
const VERS: { k: V; label: string; sub: string }[] = [
  { k: "a", label: "Antes", sub: "Capturas originales de la auditoría" },
  { k: "b", label: "Mi propuesta", sub: "B · prototipo navegable" },
  { k: "c", label: "Propuesta Claude", sub: "C · «Sala de montaje»" },
  { k: "d", label: "Alternativa D", sub: "D · solo Trabajo y Estudio" },
  { k: "e", label: "Alternativa E", sub: "E · solo Trabajo" },
];
const SIZE = { desk: { w: 1440, h: 900 }, mob: { w: 390, h: 844 } } as const;

/** Version A only: which original capture sets make up each page (Servicios = list + one service page). */
const A_SETS: Record<PageKey, { key: keyof AShots; label?: string }[]> = {
  home: [{ key: "home" }],
  trabajo: [{ key: "trabajo" }],
  servicios: [{ key: "servicios" }, { key: "servicio", label: "Página de servicio · Contenido de marca" }],
  estudio: [{ key: "estudio" }],
  contacto: [{ key: "contacto" }],
};

function readUrl() {
  const q = new URLSearchParams(window.location.search);
  const p = (q.get("p") as PageKey) || "home";
  const v = (q.get("v") || "abc").split("").filter((x): x is V => ["a", "b", "c", "d", "e"].includes(x));
  const d = (q.get("d") as D) || "desk";
  return { p: PAGES.some(([k]) => k === p) ? p : "home", v: v.length ? v : (["a", "b", "c"] as V[]), d: d === "mob" ? "mob" : "desk" } as { p: PageKey; v: V[]; d: D };
}

function AView({ shots, page, d }: { shots: AShots; page: PageKey; d: D }) {
  const dir = d === "desk" ? "d" : "m";
  return (
    <div className="sh-a">
      {A_SETS[page].map((set) => {
        const n = shots[set.key][dir];
        return (
          <div key={set.key}>
            {set.label && <p className="sep">{set.label}</p>}
            {Array.from({ length: n }, (_, i) => {
              const f = `${set.key}-${String(i).padStart(2, "0")}.jpg`;
              return (
                <figure key={f}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- original captures, shown as they are */}
                  <img src={`/lab/compare/a/${dir}/${f}`} alt={`Antes: ${set.key}, pantalla ${i + 1} de ${n}`} loading={i < 2 ? "eager" : "lazy"} />
                  <figcaption>
                    {i + 1}/{n}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

/** A device-sized frame scaled to its column. */
function Frame({ v, page, d, shots, fill = false }: { v: V; page: PageKey; d: D; shots: AShots; fill?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [dim, setDim] = useState({ w: 0, h: 0, s: 1 });
  const { w, h } = SIZE[d];
  useEffect(() => {
    const el = box.current!;
    const fit = () => {
      const cw = el.clientWidth;
      const ch = fill ? window.innerHeight - 70 : Math.max(420, window.innerHeight - el.getBoundingClientRect().top - 40);
      if (d === "desk") {
        const s = Math.min(1, cw / w);
        setDim({ w: cw, h: ch, s });
      } else {
        const s = Math.min(1, cw / w, ch / h);
        setDim({ w: w * s, h: ch, s });
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [d, w, h, fill]);
  const src = `${LAB}/${v}/${page}`;
  return (
    <div ref={box} style={{ width: "100%" }}>
      <div className="sh-frame" style={{ width: dim.w || "100%", height: dim.h || 600 }}>
        {v === "a" ? (
          <AView shots={shots} page={page} d={d} />
        ) : !has(v, page) ? (
          <div className="sh-none">
            <p>{v === "d" ? <>La alternativa D solo existe para <b>Trabajo</b> y <b>Estudio</b>.</> : <>La alternativa E solo existe para <b>Trabajo</b>.</>}</p>
          </div>
        ) : (
          dim.w > 0 && <iframe key={src + d} src={src} title={`${v.toUpperCase()} · ${page}`} style={{ width: d === "desk" ? dim.w / dim.s : w, height: dim.h / dim.s, transform: `scale(${dim.s})` }} />
        )}
      </div>
    </div>
  );
}

export function Shell({ shots }: { shots: AShots }) {
  const [st, setSt] = useState<{ p: PageKey; v: V[]; d: D } | null>(null);
  const [tab, setTab] = useState<V>("b");
  const [full, setFull] = useState<V | null>(null);
  useEffect(() => setSt(readUrl()), []);
  useEffect(() => {
    if (!st) return;
    const q = new URLSearchParams({ p: st.p, v: st.v.join(""), d: st.d });
    window.history.replaceState(null, "", `?${q}`);
  }, [st]);
  useEffect(() => {
    if (!full) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setFull(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [full]);
  if (!st) return <div className="sh" />;
  const toggle = (k: V) => setSt({ ...st, v: st.v.includes(k) ? (st.v.length > 1 ? st.v.filter((x) => x !== k) : st.v) : (["a", "b", "c", "d", "e"] as V[]).filter((x) => x === k || st.v.includes(x)) });
  const shown = st.v;
  const cols = st.d === "desk" ? shown.length : shown.length;
  return (
    <div className="sh">
      <div className="sh-top">
        <h1>
          24SHOOTS · <span>laboratorio</span> de comparación
        </h1>
        <div className="sh-grp">
          <small>Página</small>
          <div className="sh-seg">
            {PAGES.map(([k, n]) => (
              <button key={k} type="button" aria-pressed={st.p === k} onClick={() => setSt({ ...st, p: k })}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className="sh-grp">
          <small>Versiones</small>
          <div className="sh-seg">
            {VERS.map((x) => (
              <button key={x.k} type="button" aria-pressed={st.v.includes(x.k)} onClick={() => toggle(x.k)}>
                {x.k.toUpperCase()} · {x.label}
              </button>
            ))}
          </div>
        </div>
        <div className="sh-grp">
          <small>Dispositivo</small>
          <div className="sh-seg">
            <button type="button" aria-pressed={st.d === "desk"} onClick={() => setSt({ ...st, d: "desk" })}>
              Escritorio 1440
            </button>
            <button type="button" aria-pressed={st.d === "mob"} onClick={() => setSt({ ...st, d: "mob" })}>
              Móvil 390
            </button>
          </div>
        </div>
      </div>
      {/* Narrow screens: one version at a time, chosen with tabs. */}
      <div className="sh-tabs sh-top" style={{ position: "static" }}>
        <div className="sh-seg">
          {VERS.map((x) => (
            <button key={x.k} type="button" aria-pressed={tab === x.k} onClick={() => setTab(x.k)}>
              {x.k.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <Cols st={st} shots={shots} tab={tab} cols={cols} onFull={setFull} />
      <p className="sh-note">A = capturas originales (Chromium, 10-12-2026) sin modificar; se desplazan dentro del marco. B, C, D y E son prototipos navegables (D solo cubre Trabajo y Estudio; E, solo Trabajo): los enlaces internos llevan a la misma versión. En «Pantalla completa», Esc cierra.</p>
      {full && (
        <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "#0b0a09", padding: "10px var(--gutter)" }} role="dialog" aria-label="Pantalla completa">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <b style={{ fontVariationSettings: '"wdth" 66', textTransform: "uppercase" }}>
              {full.toUpperCase()} · {VERS.find((x) => x.k === full)!.label} · {PAGES.find(([k]) => k === st.p)![1]}
            </b>
            <button type="button" onClick={() => setFull(null)} className="lab-cta ghost" style={{ minHeight: 40 }}>
              <span>Cerrar</span>
              <span aria-hidden>×</span>
            </button>
          </div>
          <Frame v={full} page={st.p} d={st.d} shots={shots} fill />
        </div>
      )}
    </div>
  );
}

function Cols({ st, shots, tab, cols, onFull }: { st: { p: PageKey; v: V[]; d: D }; shots: AShots; tab: V; cols: number; onFull: (v: V) => void }) {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 760px)");
    const on = () => setNarrow(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  const list = narrow ? [tab] : st.v;
  return (
    <div className="sh-cols" style={{ gridTemplateColumns: `repeat(${narrow ? 1 : cols}, minmax(0,1fr))` }}>
      {list.map((k) => {
        const x = VERS.find((y) => y.k === k)!;
        return (
          <div key={k} className="sh-col">
            <header>
              <b>
                <i>{k.toUpperCase()}</i>
                {x.label}
              </b>
              <small>{x.sub}</small>
              <button type="button" onClick={() => onFull(k)} style={{ background: "none", border: 0, color: "inherit", cursor: "pointer", font: "500 11.5px/1 var(--font-mono)", textTransform: "uppercase", letterSpacing: ".04em", textDecoration: "underline" }}>
                Pantalla completa
              </button>
              {k !== "a" && has(k, st.p) && (
                <a href={`${LAB}/${k}/${st.p}`} target="_blank" rel="noopener">
                  Abrir ↗
                </a>
              )}
            </header>
            <Frame v={k} page={st.p} d={st.d} shots={shots} />
          </div>
        );
      })}
    </div>
  );
}
