"use client";

import { useState } from "react";

const SECTORS = ["Restauración y ocio", "Salud y deporte", "Inmobiliaria", "Empresa e instituciones", "Eventos", "Otro"];

/** "Portfolio bajo petición": sector + email; prototype submit (sends nothing). */
export function PortfolioRequest() {
  const [s, setS] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  if (done)
    return (
      <div className="ws-form" role="status">
        <p className="h-c" style={{ fontSize: "2.4rem" }}>Pedido.</p>
        <p>Prototipo: no se envía nada. En la web real, el equipo respondería con una selección de {s ? s.toLowerCase() : "tu sector"}.</p>
        <button type="button" className="ws-back" onClick={() => setDone(false)}>Volver</button>
      </div>
    );
  return (
    <form
      className="ws-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const em = String(new FormData(e.currentTarget).get("email") || "");
        if (!/^\S+@\S+\.\S+$/.test(em)) return setErr("Revisa el email.");
        setErr("");
        setDone(true);
      }}
    >
      <fieldset>
        <legend>Tu sector</legend>
        <div className="ws-chips">
          {SECTORS.map((x) => (
            <label key={x} className={s === x ? "on" : ""}>
              <input type="radio" name="sector" value={x} checked={s === x} onChange={() => setS(x)} />
              {x}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="ws-row">
        <label className="ws-f">
          <span>Email *</span>
          <input name="email" type="email" autoComplete="email" aria-invalid={!!err} />
          {err && <em>{err}</em>}
        </label>
        <label className="ws-f">
          <span>Empresa (opcional)</span>
          <input name="company" autoComplete="organization" />
        </label>
      </div>
      <button type="submit" className="lab-cta ink">
        <span>Pedir la selección</span>
        <span aria-hidden>→</span>
      </button>
    </form>
  );
}
