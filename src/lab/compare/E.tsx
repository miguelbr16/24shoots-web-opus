import Link from "next/link";
import { contact, href, LAB } from "./data";
import { PrivateRequest } from "./dui";
import { behind, eHref, estudio, opening, projects, showreel } from "./e-data";
import { Showreel, Viewer } from "./eui";
import { Loop, MenuToggle } from "./ui";

/**
 * Alternative E · Trabajo + Estudio.
 * Trabajo: ChatGPT's structure (opening → index + viewer → showreel → behind the camera → close) as an evolution of C,
 * real material only. Estudio: ChatGPT's structure; method/portrait/crew images are labelled reference images.
 * Data and replacement list: e-data.ts.
 */
export type EKey = "trabajo" | "estudio";
const eStudio = `${LAB}/e/estudio`;

function Chrome({ page, children }: { page: EKey; children: React.ReactNode }) {
  const nav: [string, string, boolean][] = [
    [eHref, "Trabajo", page === "trabajo"],
    [href("b", "servicios"), "Servicios", false],
    [eStudio, "Estudio", page === "estudio"],
    [href("b", "contacto"), "Contacto", false],
  ];
  return (
    <div className="ve">
      <p className="lab-tag">
        <span><b>E · ALTERNATIVA E</b> — Trabajo y Estudio; Servicios y Contacto enlazan a B</span>
        <span>Marcas naranjas discontinuas: notas internas</span>
      </p>
      <header className="e-h">
        <Link href={href("b", "home")} className="e-logo" aria-label="24SHOOTS, inicio"><b>24</b>SHOOTS</Link>
        <nav aria-label="Principal">
          {nav.map(([h, n, on]) => <Link key={n} href={h} aria-current={on ? "page" : undefined}>{n}</Link>)}
        </nav>
        <Link href={href("b", "contacto")} className="e-h-cta">Hablemos <span aria-hidden>→</span></Link>
        <span className="e-h-menu">
          <MenuToggle>{nav.map(([h, n]) => <Link key={n} href={h}>{n}</Link>)}</MenuToggle>
        </span>
      </header>
      <div className="e-main">{children}</div>
      <footer className="d-f">
        <span>24SHOOTS · Valencia</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <span>{contact.phone}</span>
      </footer>
    </div>
  );
}

function Close({ title }: { title: string }) {
  return (
    <section className="e-close">
      <h2>{title}</h2>
      <div>
        <Link className="d-cta" href={href("b", "contacto")}>
          <span>Hablemos</span>
          <span aria-hidden>→</span>
        </Link>
        <p className="d-alt"><a href={`mailto:${contact.email}`}>{contact.email}</a> · {contact.phone}</p>
      </div>
    </section>
  );
}

function Trabajo() {
  return (
    <>
      <section className="e-open">
        <Loop poster={opening.image} alt={opening.credit} className="e-open-img" />
        <div className="e-open-txt">
          <p className="e-crumb"><b>24SHOOTS</b> / Trabajo</p>
          <h1>{opening.title}</h1>
          <p>{opening.text}</p>
          <a className="e-down" href="#proyectos"><span aria-hidden>↓</span> Ver los 5 proyectos</a>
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
            <p className="e-kick">{showreel.kicker}</p>
            <h2>{showreel.title}</h2>
            <p className="e-p">{showreel.text}</p>
            {showreel.provisional && <p className="lab-pending" style={{ marginTop: "1rem" }}>Sustituir por el showreel definitivo</p>}
          </div>
          <Showreel poster={showreel.poster} mp4={showreel.mp4} label={showreel.cta} badge={showreel.provisional ? showreel.badge : undefined} />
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
          <p className="lab-pending" style={{ marginTop: "1rem" }}>Prototipo: no envía nada · falta decidir quién recibe y responde, plazo y formato (ver documento)</p>
        </div>
      </section>

      <Close title="Hablemos de tu próximo proyecto" />
    </>
  );
}

const Ref = ({ label }: { label: string }) => <span className="e-ref">{label}</span>;

function Estudio() {
  const s = estudio;
  return (
    <>
      <section className="e-open e-open-st">
        <Loop poster={s.hero.image} alt={s.hero.credit} className="e-open-img" />
        <div className="e-open-txt">
          <p className="e-crumb"><b>24SHOOTS</b> / Estudio</p>
          <h1>{s.hero.title}</h1>
          <p>{s.hero.text}</p>
          <a className="e-down" href="#metodo"><span aria-hidden>↓</span> Conoce cómo trabajamos</a>
        </div>
        <span className="e-credit">{s.hero.credit}</span>
      </section>

      <section id="metodo" className="e-sec">
        <div className="e-w">
          <p className="e-kick e-kick-q">Nuestro proceso</p>
          <h2 className="e-h2">Cómo trabajamos</h2>
          <ol className="e-steps">
            {s.steps.map((x) => (
              <li key={x.k}>
                <span className="e-step-img">
                  <Loop poster={x.ref} alt={`Imagen de referencia para «${x.k}»`} />
                  <Ref label={s.refLabel} />
                </span>
                <span className="e-step-n">{x.n}</span>
                <h3>{x.k}</h3>
                <p>{x.d}</p>
                {x.pending && <span className="lab-pending" style={{ margin: ".6rem 0 0" }}>Texto propuesto · pendiente de aprobación</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="e-dir">
        <div className="e-dir-img">
          <Loop poster={s.founder.ref} alt="Retrato de referencia (no es Javier Renovell)" />
          <Ref label={s.founder.refLabel} />
        </div>
        <div className="e-dir-txt">
          <p className="e-kick e-kick-q">Dirección</p>
          <h2 className="e-h2">{s.founder.name}</h2>
          <p className="e-role">{s.founder.role}</p>
        </div>
      </section>

      <section className="e-sec">
        <div className="e-w e-team">
          <div>
            <p className="e-kick e-kick-q">{s.team.kicker}</p>
            <h2 className="e-h2">{s.team.title}</h2>
            <p className="e-p">{s.team.text}</p>
            <span className="lab-pending" style={{ margin: "1rem 0 0" }}>Texto propuesto · pendiente de aprobación</span>
          </div>
          <div className="e-team-img">
            {s.team.refs.map((r, k) => (
              <span key={r}>
                <Loop poster={r} alt={`Imagen de referencia de rodaje ${k + 1}`} />
                <Ref label={s.refLabel} />
              </span>
            ))}
          </div>
        </div>
      </section>

      <Close title="¿Tienes un proyecto en mente?" />
    </>
  );
}

export function EPage({ page }: { page: EKey }) {
  return <Chrome page={page}>{page === "trabajo" ? <Trabajo /> : <Estudio />}</Chrome>;
}
