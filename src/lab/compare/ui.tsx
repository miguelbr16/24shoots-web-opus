"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/** Silent loop: poster first, plays only in view, never with reduced motion. */
export function Loop({ poster, src, className = "", alt = "", fit = "cover" }: { poster: string; src?: { webm: string; mp4: string }; className?: string; alt?: string; fit?: "cover" | "contain" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || !src || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) {
          v.src = v.canPlayType('video/webm; codecs="av01.0.05M.08"') ? src.webm : src.mp4;
          v.load();
        }
        v.play().then(() => setOn(true)).catch(() => {});
      } else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return (
    <span className={`lab-loop ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- lab prototype */}
      <img src={poster} alt={alt} loading="lazy" decoding="async" style={{ objectFit: fit }} />
      {src && <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} style={{ opacity: on ? 1 : 0, objectFit: fit }} />}
    </span>
  );
}

/** Client-side filter: items carry a key; the active tab hides the rest. */
export function Filter({ tabs, items, className = "", tabClass = "", listClass = "" }: { tabs: { key: string; label: string }[]; items: { key: string; node: ReactNode }[]; className?: string; tabClass?: string; listClass?: string }) {
  const [k, setK] = useState("all");
  return (
    <div className={className}>
      <div className={tabClass} role="tablist" aria-label="Filtrar por territorio">
        {tabs.map((t) => (
          <button key={t.key} type="button" role="tab" aria-selected={k === t.key} className={k === t.key ? "on" : ""} onClick={() => setK(t.key)}>
            {t.label}
            <span className="n">{t.key === "all" ? items.length : items.filter((i) => i.key === t.key).length}</span>
          </button>
        ))}
      </div>
      <div className={listClass}>
        {items.map((i, n) => (
          <div key={n} hidden={k !== "all" && i.key !== k} className="lab-fi">
            {i.node}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Horizontal swiper with gutter, counter, dots and arrows (never flush with the screen edge). */
export function Swiper({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    const on = () => {
      const kids = Array.from(el.children) as HTMLElement[];
      const x = el.scrollLeft;
      let best = 0;
      kids.forEach((c, n) => { if (Math.abs(c.offsetLeft - el.offsetLeft - x - parseFloat(getComputedStyle(el).paddingLeft)) < Math.abs(kids[best].offsetLeft - el.offsetLeft - x - parseFloat(getComputedStyle(el).paddingLeft))) best = n; });
      setI(best);
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);
  const go = (n: number) => {
    const el = ref.current!;
    const c = el.children[Math.max(0, Math.min(items.length - 1, n))] as HTMLElement;
    el.scrollTo({ left: c.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: "smooth" });
  };
  return (
    <div className={`lab-swiper ${className}`} role="region" aria-roledescription="carrusel" aria-label={label}>
      <div ref={ref} className="lab-swiper-track">
        {items}
      </div>
      <div className="lab-swiper-ctl">
        <span className="lab-swiper-count" aria-live="polite">
          <b>{String(i + 1).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")} · Desliza
        </span>
        <span className="lab-swiper-dots" aria-hidden>
          {items.map((_, n) => (
            <i key={n} className={n === i ? "on" : ""} />
          ))}
        </span>
        <span className="lab-swiper-arrows">
          <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Anterior">←</button>
          <button type="button" onClick={() => go(i + 1)} disabled={i === items.length - 1} aria-label="Siguiente">→</button>
        </span>
      </div>
    </div>
  );
}

/** Mobile menu toggle for the prototypes' headers. */
export function MenuToggle({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={`lab-menu-btn ${className}`} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? "Cerrar" : "Menú"}
      </button>
      {open && (
        <div className="lab-menu" onClick={() => setOpen(false)}>
          {children}
        </div>
      )}
    </>
  );
}

/** Short contact form: territory chips, optional pack (only for Brand Content), validation, prototype submit. */
export function LabForm({ territories, packs, variant }: { territories: { key: string; name: string }[]; packs: { slug: string; name: string }[]; variant: "b" | "c" }) {
  const [t, setT] = useState<string>("");
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const n: Record<string, string> = {};
    if (!String(f.get("name") || "").trim()) n.name = "Escribe tu nombre.";
    if (!/^\S+@\S+\.\S+$/.test(String(f.get("email") || ""))) n.email = "Revisa el email.";
    if (String(f.get("msg") || "").trim().length < 10) n.msg = "Cuéntanos un poco más.";
    setErr(n);
    if (!Object.keys(n).length) setSent(true);
  };
  if (sent)
    return (
      <div className={`lab-form-done ${variant}`} role="status">
        <p className="big">Recibido.</p>
        <p>Prototipo: este formulario no envía nada. En la web real respondería una persona del equipo.</p>
        <button type="button" onClick={() => setSent(false)}>Volver al formulario</button>
      </div>
    );
  return (
    <form className={`lab-form ${variant}`} onSubmit={submit} noValidate>
      <fieldset>
        <legend>¿Sobre qué quieres hablar?</legend>
        <div className="chips">
          {[...territories, { key: "other", name: "Otra cosa" }].map((x) => (
            <label key={x.key} className={t === x.key ? "on" : ""}>
              <input type="radio" name="t" value={x.key} checked={t === x.key} onChange={() => setT(x.key)} />
              {x.name}
            </label>
          ))}
        </div>
      </fieldset>
      {t === "brand" && (
        <fieldset>
          <legend>¿Te interesa un pack mensual? <span>(opcional)</span></legend>
          <div className="chips">
            {[...packs.map((p) => ({ k: p.slug, n: p.name.replace(/^Pack /, "") })), { k: "nose", n: "Aún no lo sé" }].map((p) => (
              <label key={p.k}>
                <input type="radio" name="pack" value={p.k} />
                {p.n}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="row">
        <label className="f">
          <span>Nombre *</span>
          <input name="name" autoComplete="name" aria-invalid={!!err.name} />
          {err.name && <em>{err.name}</em>}
        </label>
        <label className="f">
          <span>Email *</span>
          <input name="email" type="email" autoComplete="email" aria-invalid={!!err.email} />
          {err.email && <em>{err.email}</em>}
        </label>
      </div>
      <label className="f">
        <span>Empresa (opcional)</span>
        <input name="company" autoComplete="organization" />
      </label>
      <label className="f">
        <span>¿Qué tienes entre manos? *</span>
        <textarea name="msg" rows={4} placeholder="Ej.: abrimos local en enero y queremos contenido para redes cada mes." aria-invalid={!!err.msg} />
        {err.msg && <em>{err.msg}</em>}
      </label>
      <div className="send">
        <button type="submit" className="lab-cta">
          <span>Enviar</span>
          <span aria-hidden>→</span>
        </button>
        <p>Usaremos tus datos solo para responderte.</p>
      </div>
    </form>
  );
}
