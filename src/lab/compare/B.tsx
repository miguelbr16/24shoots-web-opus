import Link from "next/link";
import { t } from "@/content/copy";
import { byTerritory, clients, contact, founder, founderHeadline, hero, href, method, packList, PAGES, positioning, projects, territories, type PageKey, type Project } from "./data";
import { Filter, LabForm, Loop, MenuToggle, Swiper } from "./ui";

/**
 * VERSION B — the brief's proposal: an evolution of the current site.
 * Keeps the montage opening, adds the clear identification, "Hablemos" + "Ver trabajo",
 * the three territories, projects up front, services with images, the 4-step method,
 * a short form and a fixed bottom contact bar on phones.
 */

const P = ({ children = "Texto propuesto · pendiente de aprobación" }: { children?: string }) => <span className="lab-pending">{children}</span>;
const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm4.5 11.96c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.7c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z" />
  </svg>
);
const Cta = ({ to, children, cls = "" }: { to: string; children: string; cls?: string }) => (
  <Link href={to} className={`lab-cta ${cls}`}>
    <span>{children}</span>
    <span aria-hidden>→</span>
  </Link>
);
const terrHref = (k: string) => `${href("b", "servicios")}#${k}`;

export function Chrome({ page, children }: { page: PageKey; children: React.ReactNode }) {
  const nav = PAGES.filter(([k]) => k !== "home");
  return (
    <div className="vb">
      <p className="lab-tag">
        <span><b>B · TU PROPUESTA</b> — prototipo del laboratorio</span>
        <span>Textos marcados: pendientes de aprobación</span>
      </p>
      <header className="b-h">
        <div className="w">
          <Link href={href("b", "home")} className="b-logo" aria-label="24SHOOTS, inicio">
            <b>24</b>SHOOTS
          </Link>
          <nav className="b-nav" aria-label="Principal">
            {nav.map(([k, n]) => (
              <Link key={k} href={href("b", k)} aria-current={k === page ? "page" : undefined}>
                {n}
              </Link>
            ))}
          </nav>
          <Cta to={href("b", "contacto")}>Hablemos</Cta>
          <MenuToggle>
            {PAGES.map(([k, n]) => (
              <Link key={k} href={href("b", k)}>
                {n}
              </Link>
            ))}
          </MenuToggle>
        </div>
      </header>
      <main>{children}</main>
      <footer className="b-f">
        <div className="w">
          <div>
            <p className="b-logo">
              <b>24</b>SHOOTS
            </p>
            <p style={{ marginTop: ".6rem", maxWidth: "34ch" }}>{positioning}. Valencia.</p>
          </div>
          <div>
            {nav.map(([k, n]) => (
              <Link key={k} href={href("b", k)}>
                {n}
              </Link>
            ))}
          </div>
          <div>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.wa}>WhatsApp {contact.phone}</a>
            <a href={contact.ig}>Instagram {contact.igHandle}</a>
          </div>
        </div>
      </footer>
      {/* Phones: one fixed bar instead of a floating bubble; .vb reserves its height so nothing is covered. */}
      <div className="b-bar">
        <Cta to={href("b", "contacto")}>Hablemos</Cta>
        <a className="lab-wa" href={contact.wa} aria-label="Escribir por WhatsApp">
          <WaIcon />
        </a>
      </div>
    </div>
  );
}

function Tile({ p, cls = "" }: { p: Project; cls?: string }) {
  const terr = territories.find((x) => x.key === p.territory)!;
  return (
    <Link href={href("b", "trabajo")} className={`b-tile ${cls}`}>
      <Loop poster={p.poster} src={p.loop} alt={`${p.client}: ${p.title}`} />
      <span className="t">{terr.name}</span>
      <span className="cap">
        <b>{p.client}</b>
        <span>{p.title}</span>
      </span>
    </Link>
  );
}

function Close() {
  return (
    <section className="b-close">
      <div className="w">
        <p className="k" style={{ color: "#0e0d0c" }}>Empezar</p>
        <h2 className="h-c" style={{ marginTop: "1rem" }}>¿Tienes algo que contar?</h2>
        <p style={{ marginTop: "1rem", maxWidth: "44ch", fontSize: "1.1rem" }}>Cuéntanos qué es, cuándo es y para quién. Te responde una persona del equipo.</p>
        <div className="row">
          <Cta to={href("b", "contacto")} cls="ink">Cuéntanos tu proyecto</Cta>
          <Link className="t" href={`${href("b", "servicios")}#packs`}>¿Contenido cada mes? Ver los packs</Link>
          <a className="t" href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
    </section>
  );
}

function Method({ title = "Te guiamos de principio a fin." }: { title?: string }) {
  return (
    <section className="b-paper">
      <div className="w">
        <p className="k">El método</p>
        <h2 className="h-l" style={{ marginTop: ".8rem" }}>{title}</h2>
        <ol className="b-steps" style={{ padding: 0 }}>
          {method.map((m, i) => (
            <li key={m.k}>
              <span className="k">0{i + 1}</span>
              <b>{m.k}</b>
              <p>{m.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Clients() {
  return (
    <section className="rule">
      <div className="w">
        <p className="k">Han trabajado con nosotros</p>
        <p className="b-clients" style={{ marginTop: "1.2rem" }}>
          {clients.map((c, i) => (
            <span key={c}>
              {c}
              {i < clients.length - 1 && <i> / </i>}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ---------------- Home ---------------- */
function Home() {
  const pick = (s: string) => projects.find((p) => p.slug === s)!;
  const sel = ["oceans", "huhtamaki-50", "aurum", "physem", "alex-navarro"].map(pick);
  return (
    <>
      <section className="b-hero">
        <div className="bg">
          <Loop className="w" poster={hero.wide.poster} src={{ webm: hero.wide.webm, mp4: hero.wide.mp4 }} alt="Montaje de trabajos recientes de 24SHOOTS" />
          <Loop className="t" poster={hero.tall.poster} src={{ webm: hero.tall.webm, mp4: hero.tall.mp4 }} alt="Montaje de trabajos recientes de 24SHOOTS" />
        </div>
        <div className="shade" />
        <div className="w in">
          <p className="badge">
            <span className="rec" aria-hidden /> {positioning}
          </p>
          <h1 className="h-xl">Tu marca ya tiene algo que contar.</h1>
          <p className="lead">Brand content, campañas y eventos corporativos. Lo pensamos, lo grabamos y lo medimos con el mismo equipo. <P /></p>
          <div className="ctas">
            <Cta to={href("b", "contacto")}>Hablemos</Cta>
            <Cta to={href("b", "trabajo")} cls="ghost">Ver trabajo</Cta>
          </div>
          <nav className="b-terr" aria-label="Territorios">
            {territories.map((x) => (
              <Link key={x.key} href={terrHref(x.key)}>
                <span>{x.name}</span>→
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section>
        <div className="w">
          <div className="b-sec-h">
            <div>
              <p className="k">Trabajo seleccionado</p>
              <h2 className="h-l" style={{ marginTop: ".8rem" }}>Lo que hemos contado.</h2>
            </div>
            <Link className="b-link" href={href("b", "trabajo")}>Ver todo el trabajo →</Link>
          </div>
          <div className="b-work">
            <Tile p={sel[0]} cls="o" />
            <Tile p={sel[1]} cls="wide" />
            <Tile p={sel[2]} />
            <Tile p={sel[3]} />
            <Tile p={sel[4]} />
          </div>
          <div className="b-work-m">
            <Swiper label="Trabajo seleccionado">
              {sel.map((p) => (
                <Tile key={p.slug} p={p} />
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      <section className="rule">
        <div className="w">
          <p className="k">Lo que hacemos</p>
          <h2 className="h-l" style={{ marginTop: ".8rem", marginBottom: "2.2rem" }}>Tres territorios, un mismo equipo.</h2>
          <div className="b-terr3">
            {territories.map((x) => {
              const p = byTerritory(x.key)[0];
              return (
                <Link key={x.key} href={terrHref(x.key)}>
                  <Loop poster={x.key === "events" ? projects.find((q) => q.slug === "huhtamaki-50")!.stills[6] : x.key === "campaigns" ? p.stills[1] : p.stills[0] ?? p.poster} alt={`${x.name}: ${p.client}`} />
                  <span>
                    <span className="nm">
                      <b>{x.name}</b>→
                    </span>
                    <p>{x.line}</p>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Method />
      <Clients />
      <Close />
    </>
  );
}

/* ---------------- Trabajo ---------------- */
function CaseRow({ p }: { p: Project }) {
  const terr = territories.find((x) => x.key === p.territory)!;
  return (
    <article className="b-case">
      <div className={`media ${p.format === "vertical" ? "v" : "h"}`}>
        <Loop poster={p.poster} src={p.loop} alt={`${p.client}: ${p.title}`} />
        {p.format === "vertical" && p.stills.slice(0, 2).map((s) => <Loop key={s} poster={s} alt={`${p.client}, fotograma`} />)}
      </div>
      <div>
        <h2>{p.client}</h2>
        <h3>{p.title}</h3>
        <dl>
          <dt>Territorio</dt>
          <dd>
            {terr.name}
            {p.territoryPending && <P>Asignación pendiente de confirmar</P>}
          </dd>
          <dt>Tipo</dt>
          <dd>{p.kind}</dd>
          {p.role && (
            <>
              <dt>Trabajo realizado</dt>
              <dd>
                {p.role}
                {p.rolePending && <P>Pendiente de confirmar</P>}
              </dd>
            </>
          )}
          <dt>Piezas</dt>
          <dd>{p.pieces.join(" · ")}</dd>
          {p.when && (
            <>
              <dt>Fecha</dt>
              <dd>{p.when}</dd>
            </>
          )}
          {p.with && (
            <>
              <dt>Con</dt>
              <dd>{p.with}</dd>
            </>
          )}
        </dl>
        {p.summary && <p className="sum">{p.summary}</p>}
      </div>
    </article>
  );
}

function Work() {
  return (
    <>
      <section>
        <div className="w">
          <h1 className="h-xl">Trabajo</h1>
          <p className="lead" style={{ marginTop: "1.2rem" }}>Contenido de marca, campañas y eventos corporativos. Cada proyecto empieza con la misma pregunta: qué hay que contar. <P /></p>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="w">
          <Filter
            className="b-filter"
            tabs={[{ key: "all", label: "Todo" }, ...territories.map((x) => ({ key: x.key, label: x.name }))]}
            items={projects.map((p) => ({ key: p.territory, node: <CaseRow p={p} /> }))}
          />
        </div>
      </section>
      <Close />
    </>
  );
}

/* ---------------- Servicios ---------------- */
function Services() {
  return (
    <>
      <section>
        <div className="w">
          <h1 className="h-xl">Servicios</h1>
          <p className="lead" style={{ marginTop: "1.2rem" }}>Tres territorios. En todos, el mismo equipo que piensa, graba y mide. <P /></p>
        </div>
      </section>
      <nav className="b-subnav" aria-label="Territorios">
        <div className="w">
          {territories.map((x) => (
            <a key={x.key} href={`#${x.key}`}>
              {x.letter} · {x.name}
            </a>
          ))}
          <a href="#packs">Packs mensuales</a>
        </div>
      </nav>
      {territories.map((x) => {
        const ps = byTerritory(x.key);
        const imgs = x.key === "events" ? [ps[0].stills[6], ps[1].stills[7], ps[3].stills[1]] : x.key === "campaigns" ? [ps[0].poster, ps[0].stills[1], ps[0].stills[0]] : ps.map((p) => p.stills[0] ?? p.poster);
        return (
          <section key={x.key} id={x.key} className="b-svc rule">
            <div className="w">
              <div className="top">
                <div>
                  <p className="let">{x.letter} — Territorio</p>
                  <h2 className="nm">{x.name}</h2>
                  <p className="lead" style={{ marginTop: "1rem" }}>{x.line}</p>
                </div>
                <div className="strip">
                  {imgs.slice(0, 3).map((s) => (
                    <Loop key={s} poster={s} alt={`${x.name}: trabajo real`} />
                  ))}
                </div>
              </div>
              <div className="cols">
                <div>
                  <h3>Qué problema resuelve</h3>
                  <p>{x.problem}</p>
                </div>
                <div>
                  <h3>Qué hacemos</h3>
                  <ol>
                    {x.approach.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h3>Qué te llevas</h3>
                  <ul>
                    {x.deliverables.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="rel">
                <span className="k">Proyectos</span>
                {ps.map((p) => (
                  <Link key={p.slug} href={href("b", "trabajo")}>
                    <Loop poster={p.poster} alt="" />
                    {p.client}
                  </Link>
                ))}
                {x.key === "campaigns" && <P>Solo un caso documentado: faltan campañas</P>}
              </div>
              <div className="rel" style={{ marginTop: "1.6rem" }}>
                <Cta to={href("b", "contacto")}>Hablemos</Cta>
                {x.key === "brand" && (
                  <a className="b-link" href="#packs">
                    Ver packs mensuales →
                  </a>
                )}
              </div>
            </div>
          </section>
        );
      })}
      <section id="packs" className="b-svc rule">
        <div className="w">
          <p className="k">Para marcas que quieren contenido cada mes</p>
          <h2 className="h-l" style={{ marginTop: ".8rem" }}>Packs mensuales</h2>
          <div className="b-packs">
            {packList.map((p) => (
              <article key={p.slug}>
                <h3>{p.name}</h3>
                <p>{p.forWhom}</p>
                <ul>
                  {p.includes.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Close />
    </>
  );
}

/* ---------------- Estudio ---------------- */
function Studio() {
  const caps = Array.from(new Set(territories.flatMap((x) => x.capabilities)));
  return (
    <>
      <section>
        <div className="w">
          <h1 className="h-xl">Estudio</h1>
          <p className="lead" style={{ marginTop: "1.2rem" }}>{positioning}, con base en Valencia. Pensamos, rodamos y montamos piezas de vídeo y fotografía que una marca puede usar para contar lo que hace. <P /></p>
        </div>
      </section>
      <section className="rule">
        <div className="w b-founder">
          <div className="lab-asset">ASSET PENDIENTE<br />Foto real de Javier Renovell</div>
          <div>
            <p className="k">Quién hay detrás</p>
            <h2 className="h-l" style={{ marginTop: ".8rem" }}>{founder.name}</h2>
            <p className="lead" style={{ marginTop: ".4rem" }}>{founder.role}</p>
            <p className="k" style={{ marginTop: "1.6rem" }}>Su titular en LinkedIn</p>
            <blockquote>«{founderHeadline}»</blockquote>
          </div>
        </div>
      </section>
      <Method title="Cómo trabajamos." />
      <section>
        <div className="w">
          <p className="k">Lo que sabemos hacer</p>
          <div className="b-caps">
            {caps.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <p className="lead" style={{ marginTop: "2rem" }}>{t("es").clients.agencies}</p>
        </div>
      </section>
      <Clients />
      <Close />
    </>
  );
}

/* ---------------- Contacto ---------------- */
function Contact() {
  return (
    <section>
      <div className="w b-contact">
        <div>
          <h1 className="h-xl">Hablemos</h1>
          <p className="lead" style={{ marginTop: "1.2rem" }}>Cuéntanos qué necesitas y te respondemos con una propuesta. Si lo prefieres, escríbenos directamente.</p>
          <div className="b-direct">
            <a href={contact.wa}>
              <span className="lab-wa">
                <WaIcon />
              </span>
              <span>
                <small>WhatsApp</small>
                {contact.phone}
              </span>
            </a>
            <a href={`mailto:${contact.email}`}>
              <span className="lab-wa" style={{ background: "var(--color-ink-2)", color: "var(--color-bone)", boxShadow: "inset 0 0 0 1px var(--rule)" }}>@</span>
              <span>
                <small>Email</small>
                {contact.email}
              </span>
            </a>
            <a href={contact.ig}>
              <span className="lab-wa" style={{ background: "var(--color-ink-2)", color: "var(--color-bone)", boxShadow: "inset 0 0 0 1px var(--rule)" }}>IG</span>
              <span>
                <small>Instagram</small>
                {contact.igHandle}
              </span>
            </a>
          </div>
          <p className="k" style={{ marginTop: "2rem" }}>Con base en Valencia</p>
        </div>
        <LabForm variant="b" territories={territories.map((x) => ({ key: x.key, name: x.name }))} packs={packList} />
      </div>
    </section>
  );
}

export function BPage({ page }: { page: PageKey }) {
  const View = { home: Home, trabajo: Work, servicios: Services, estudio: Studio, contacto: Contact }[page];
  return (
    <Chrome page={page}>
      <View />
    </Chrome>
  );
}

