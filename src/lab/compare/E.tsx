import Link from "next/link";
import { contact, href } from "./data";
import { dHref } from "./d-data";
import { PrivateRequest } from "./dui";
import { behind, eHref, opening, projects, showreel } from "./e-data";
import { Showreel, Viewer } from "./eui";
import { Loop, MenuToggle } from "./ui";

/**
 * Alternative E · Trabajo. ChatGPT's structure (opening → index + viewer → showreel → behind the camera → close)
 * as an evolution of C, with real material only. Data and replacement list: e-data.ts.
 */
export function EPage() {
  const nav: [string, string][] = [
    [eHref, "Trabajo"],
    [href("b", "servicios"), "Servicios"],
    [dHref("estudio"), "Estudio"],
    [href("b", "contacto"), "Contacto"],
  ];
  return (
    <div className="ve">
      <p className="lab-tag">
        <span><b>E · ALTERNATIVA E</b> — solo Trabajo; Estudio enlaza a D, Servicios y Contacto a B</span>
        <span>Marcas naranjas discontinuas: notas internas</span>
      </p>
      <header className="e-h">
        <Link href={href("b", "home")} className="e-logo" aria-label="24SHOOTS, inicio"><b>24</b>SHOOTS</Link>
        <nav aria-label="Principal">
          {nav.map(([h, n]) => <Link key={n} href={h} aria-current={h === eHref ? "page" : undefined}>{n}</Link>)}
        </nav>
        <Link href={href("b", "contacto")} className="e-h-cta">Hablemos <span aria-hidden>→</span></Link>
        <span className="e-h-menu">
          <MenuToggle>{nav.map(([h, n]) => <Link key={n} href={h}>{n}</Link>)}</MenuToggle>
        </span>
      </header>

      <main>
        <section className="e-open">
          <Loop poster={opening.image} alt={opening.credit} className="e-open-img" />
          <div className="e-open-txt">
            <p className="e-crumb"><b>24SHOOTS</b> / Trabajo</p>
            <h1>{opening.title}</h1>
            <p>{opening.text}</p>
            <a className="e-down" href="#proyectos"><span aria-hidden>↓</span> Explorar proyectos</a>
          </div>
          <span className="e-credit">{opening.credit}</span>
        </section>

        <section id="proyectos" className="e-sec">
          <div className="e-w">
            <Viewer projects={projects} />
          </div>
        </section>

        <section className="e-sec e-reel">
          <div className="e-w e-reel-in">
            <div>
              <p className="e-kick">{showreel.title}</p>
              <h2>24SHOOTS<br />Reel</h2>
              <p className="e-p">{showreel.text}</p>
              <p className="lab-pending" style={{ marginTop: "1rem" }}>{showreel.note}</p>
            </div>
            <Showreel poster={showreel.poster} mp4={showreel.mp4} label="Ver showreel" />
          </div>
        </section>

        <section id="portfolio" className="e-behind">
          <div className="e-behind-img">
            <Loop poster={behind.image} alt={behind.credit} />
            <span className="e-credit">{behind.credit}</span>
          </div>
          <div className="e-behind-txt">
            <h2>{behind.title}</h2>
            <p className="e-p">{behind.text}</p>
            <PrivateRequest cta={behind.cta} email={contact.email} />
            <p className="lab-pending" style={{ marginTop: "1rem" }}>Pendiente: quién responde y en qué plazo</p>
          </div>
        </section>

        <section className="e-close">
          <h2>Hablemos de tu próximo proyecto</h2>
          <div>
            <Link className="d-cta" href={href("b", "contacto")}>
              <span>Hablemos</span>
              <span aria-hidden>→</span>
            </Link>
            <p className="d-alt"><a href={`mailto:${contact.email}`}>{contact.email}</a> · {contact.phone}</p>
          </div>
        </section>
      </main>
      <footer className="d-f">
        <span>24SHOOTS · Valencia</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <span>{contact.phone}</span>
      </footer>
    </div>
  );
}
