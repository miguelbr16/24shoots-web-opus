"use client";

import { useState } from "react";

/** «Solicitar portfolio privado»: one button that opens a short request (email + what you want to see). Prototype: sends nothing. */
export function PrivateRequest({ cta, email }: { cta: string; email: string }) {
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  if (done)
    return (
      <div className="d-req-done" role="status">
        <p className="d-big">Recibido.</p>
        <p>Prototipo: no se envía nada. En la web real, 24SHOOTS respondería por email con una selección privada.</p>
        <button type="button" onClick={() => { setDone(false); setOpen(false); }}>Volver</button>
      </div>
    );
  return (
    <div className="d-req">
      <button type="button" className="d-cta" aria-expanded={open} aria-controls="d-req-form" onClick={() => setOpen(!open)}>
        <span>{cta}</span>
        <span aria-hidden>{open ? "−" : "→"}</span>
      </button>
      <p className="d-alt">
        O escríbenos a <a href={`mailto:${email}?subject=Portfolio%20privado`}>{email}</a>
      </p>
      {open && (
        <form
          id="d-req-form"
          className="d-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const em = String(f.get("email") || "");
            if (!/^\S+@\S+\.\S+$/.test(em)) return setErr("Revisa el email.");
            setErr("");
            setDone(true);
          }}
        >
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" aria-invalid={!!err} aria-describedby={err ? "d-req-err" : undefined} />
          </label>
          {err && <em id="d-req-err">{err}</em>}
          <label>
            <span>Qué te gustaría ver <i>(opcional)</i></span>
            <textarea name="what" rows={3} placeholder="Sector, formato o tipo de producción" />
          </label>
          <button type="submit" className="d-cta ink">
            <span>Enviar solicitud</span>
            <span aria-hidden>→</span>
          </button>
        </form>
      )}
    </div>
  );
}
