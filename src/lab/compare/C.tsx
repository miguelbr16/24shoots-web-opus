import Link from "next/link";
import { t } from "@/content/copy";
import { byTerritory, contact, founder, founderHeadline, href, method, packList, PAGES, projects, sheet, territories, type PageKey, type Project } from "./data";
import { Filter, LabForm, Loop, MenuToggle } from "./ui";
import { ReelTabs, SelectionIndex } from "./cui";

/**
 * VERSION C — "Sala de montaje" (Claude's proposal).
 * The site behaves like a studio's working material: a film strip that says what we do on the
 * first screen, a "Selección" index with a viewer, contact sheets on paper, a timeline for the
 * method, slates for project data and end credits for clients. Orange is only REC / cut / action.
 * No floating elements: contact lives in the header on every screen size.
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
const terrName = (k: string) => territories.find((x) => x.key === k)!.name;
const tcode = (n: number) => `00:0${n}:${String(n * 7 + 3).padStart(2, "0")}:00`;

function Chrome({ page, children }: { page: PageKey; children: React.ReactNode }) {
  const nav = PAGES.filter(([k]) => k !== "home");
  return (
    <div className="vc">
      <p className="lab-tag">
        <span><b>C · PROPUESTA CLAUDE</b> — «Sala de montaje» · prototipo del laboratorio</span>
        <span>Textos marcados: pendientes de aprobación</span>
      </p>
      <header className="c-h">
        <div className="w">
          <Link href={href("c", "home")} className="c-logo" aria-label="24SHOOTS, inicio">
            <span className="rec" aria-hidden />
            24SHOOTS
          </Link>
          <nav className="c-nav" aria-label="Principal">
            {nav.map(([k, n], i) => (
              <Link key={k} href={href("c", k)} aria-current={k === page ? "page" : undefined}>
                <i>0{i + 1}</i>
                {n}
              </Link>
            ))}
          </nav>
          <div className="act">
            <a className="lab-wa" href={contact.wa} aria-label="Escribir por WhatsApp">
              <WaIcon />
            </a>
            <Cta to={href("c", "contacto")}>Hablemos</Cta>
            <MenuToggle>
              {PAGES.map(([k, n]) => (
                <Link key={k} href={href("c", k)}>
                  {n}
                </Link>
              ))}
              <Link href={href("c", "contacto")} style={{ color: "#e8833a" }}>
                Hablemos →
              </Link>
            </MenuToggle>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="c-f">
        <div className="w">
          <p className="big" aria-hidden>
            <b>24</b>SHOOTS
          </p>
          <div className="cols">
            <p>Estudio creativo de contenido y comunicación visual para marcas. Valencia.</p>
            <div>
              {nav.map(([k, n]) => (
                <Link key={k} href={href("c", k)}>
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
        </div>
      </footer>
    </div>
  );
}

function Slate({ cta = "Rellenar la claqueta" }: { cta?: string }) {
  return (
    <section>
      <div className="w">
        <div className="c-slate">
          <div className="bar" aria-hidden />
          <div className="gr">
            <div>
              <small>Producción</small>
              <span className="blank">Tu marca</span>
            </div>
            <div>
              <small>Territorio</small>
              <span>Brand · Campaña · Evento</span>
            </div>
            <div>
              <small>Toma</small>
              <span>01</span>
            </div>
          </div>
          <div className="go">
            <p className="body" style={{ margin: 0 }}>Cuéntanos qué quieres contar y cuándo. Te responde una persona del equipo.</p>
            <Cta to={href("c", "contacto")}>{cta}</Cta>
          </div>
        </div>
      </div>
    </section>
  );
}

function Credits() {
  const all = [...projects.map((p) => ({ c: p.client, r: `${terrName(p.territory)} · ${p.kind}` }))];
  return (
    <section style={{ borderTop: "1px solid var(--rule)" }}>
      <div className="w">
        <p className="tc">Créditos · <b>clientes</b></p>
        <h2 className="cx" style={{ fontSize: "clamp(2.4rem,1rem + 4vw,5rem)", marginTop: "1rem" }}>Con quién hemos rodado</h2>
        <ul className="c-credits" style={{ padding: 0 }}>
          {all.map((x) => (
            <li key={x.c}>
              <span>{x.r}</span>
              <b>{x.c}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section>
      <div className="w">
        <p className="tc">Línea de tiempo · <b>método</b></p>
        <h2 className="cx" style={{ fontSize: "clamp(2.4rem,1rem + 4vw,5rem)", marginTop: "1rem" }}>Pensar, preparar, grabar, medir.</h2>
        <ol className="c-tl" style={{ paddingLeft: undefined }}>
          {method.map((m, i) => (
            <li key={m.k}>
              <span className="tcd">{tcode(i)}</span>
              <b>{m.k}</b>
              <p>{m.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Home ---------------- */
function Home() {
  const huh = projects.find((p) => p.slug === "huhtamaki-50")!;
  const strip = [
    { k: "brand", p: projects.find((p) => p.slug === "oceans")! },
    { k: "campaigns", p: projects.find((p) => p.slug === "aurum")! },
    { k: "events", p: huh },
  ];
  const sel = ["oceans", "huhtamaki-50", "aurum", "physem", "imperia-scm", "alex-navarro", "premios-isabel-ferrer"].map((s) => projects.find((p) => p.slug === s)!);
  const marks = new Set([2, 5, 9]);
  return (
    <>
      <section className="w c-open">
        <div>
          <p className="tc">
            <b>● REC</b> · Valencia · estudio creativo
          </p>
          <h1 className="cx">Contenido y comunicación visual para marcas.</h1>
          <p className="body">Brand content, campañas y eventos corporativos. Lo pensamos, lo grabamos y lo medimos con el mismo equipo. <P /></p>
          <div className="ctas">
            <Cta to={href("c", "contacto")}>Hablemos</Cta>
            <Cta to={href("c", "trabajo")} cls="ghost">Ver trabajo</Cta>
          </div>
        </div>
        <div className="c-strip">
          <div className="fr">
            {strip.map(({ k, p }, i) => (
              <Link key={k} href={`${href("c", "servicios")}#${k}`}>
                <Loop poster={k === "events" ? p.stills[4] : p.poster} src={p.loop} alt={`${terrName(k)}: ${p.client}`} />
                <span className="lb">
                  <b>{"ABC"[i]}</b>
                  <span>{tcode(i + 1)}</span>
                </span>
                <span className="nm">{terrName(k)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ borderTop: "1px solid var(--rule)" }}>
        <div className="w">
          <p className="tc">Selección · <b>{sel.length} proyectos</b></p>
          <h2 className="cx" style={{ fontSize: "clamp(2.4rem,1rem + 4vw,5rem)", margin: "1rem 0 2.2rem" }}>Lo que ha pasado por la mesa de montaje.</h2>
          <SelectionIndex
            rows={sel.map((p) => ({ slug: p.slug, client: p.client, title: p.title, terr: terrName(p.territory), kind: p.format === "vertical" ? "Vertical · redes" : "Película · 16:9", poster: p.format === "vertical" ? p.poster : p.stills[3] ?? p.poster, loop: p.loop }))}
            action={<Cta to={href("c", "trabajo")} cls="ghost">Ver toda la selección</Cta>}
          />
        </div>
      </section>

      <section className="c-paper">
        <div className="w c-sheet-wrap">
          <div>
            <p className="tc">Hoja de contactos · Huhtamaki, 50 aniversario</p>
            <h2 className="cx" style={{ fontSize: "clamp(2.4rem,1rem + 4vw,5rem)", marginTop: "1rem" }}>Un rodaje, muchas piezas.</h2>
            <p className="body" style={{ marginTop: "1rem" }}>Doce fotogramas reales del mismo día. De un rodaje bien planteado pueden salir:</p>
            <ul className="c-out">
              {t("es").day.outputs.map((o, i) => (
                <li key={o}>
                  <span>0{i + 1}</span>
                  {o}
                </li>
              ))}
            </ul>
            <p className="tc" style={{ marginTop: "1rem" }}>Las marcas naranjas son un ejemplo de selección</p>
          </div>
          <div className="c-sheet">
            {sheet.map((s, n) => (
              <figure key={s} className={marks.has(n) ? "mk" : ""}>
                {/* eslint-disable-next-line @next/next/no-img-element -- lab prototype */}
                <img src={s} alt={`Huhtamaki, fotograma ${n + 1}`} loading="lazy" />
                <figcaption>{String(n + 1).padStart(2, "0")}A</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="c-terr">
        <div className="w">
          <p className="tc">Tres bobinas · <b>territorios</b></p>
          <div style={{ marginTop: "1.6rem" }}>
            {territories.map((x) => {
              const p = byTerritory(x.key)[0];
              return (
                <Link key={x.key} href={`${href("c", "servicios")}#${x.key}`}>
                  <span className="L">{x.letter}</span>
                  <span className="nm">{x.name}</span>
                  <p>{x.line}</p>
                  <span className="go">
                    <Loop poster={x.key === "events" ? p.stills[6] : p.stills[0] ?? p.poster} alt={`${x.name}: ${p.client}`} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Timeline />
      <Credits />
      <Slate />
    </>
  );
}

/* ---------------- Trabajo ---------------- */
function Seq({ p, n }: { p: Project; n: number }) {
  return (
    <article className="c-seq">
      <div className="grid">
        {p.format === "vertical" ? (
          <div className="film v">
            <Loop poster={p.poster} src={p.loop} alt={`${p.client}: ${p.title}`} />
            {p.stills.slice(0, 2).map((s) => (
              <Loop key={s} poster={s} alt={`${p.client}, fotograma`} />
            ))}
          </div>
        ) : (
          <div className="scope">
            <Loop poster={p.stills[3] ?? p.poster} src={p.loop} alt={`${p.client}: ${p.title}`} />
            <span className="tcode">{tcode(n % 9)}</span>
          </div>
        )}
        <div>
          <p className="tc">
            <b>{String(n + 1).padStart(2, "0")}</b> · {terrName(p.territory)}
          </p>
          <h2 className="cx" style={{ marginTop: ".6rem" }}>{p.client}</h2>
          <h3>{p.title}</h3>
          <div className="c-claq">
            <div>
              <small>Territorio</small>
              <span>
                {terrName(p.territory)}
                {p.territoryPending && <P>Asignación pendiente</P>}
              </span>
            </div>
            <div>
              <small>Tipo</small>
              <span>{p.kind}</span>
            </div>
            {p.role && (
              <div>
                <small>Trabajo</small>
                <span>
                  {p.role}
                  {p.rolePending && <P>Pendiente de confirmar</P>}
                </span>
              </div>
            )}
            <div>
              <small>Piezas</small>
              <span>{p.pieces.join(" · ")}</span>
            </div>
            {p.when && (
              <div>
                <small>Fecha</small>
                <span>{p.when}</span>
              </div>
            )}
            {p.with && (
              <div>
                <small>Con</small>
                <span>{p.with}</span>
              </div>
            )}
          </div>
          {p.summary && <p className="body" style={{ marginTop: "1rem", fontSize: "1rem" }}>{p.summary}</p>}
        </div>
      </div>
    </article>
  );
}

function Work() {
  return (
    <>
      <section>
        <div className="w">
          <p className="tc">
            <b>● REC</b> · selección de trabajo
          </p>
          <h1 className="cx" style={{ fontSize: "clamp(3.4rem,1rem + 8vw,10rem)", marginTop: "1rem" }}>Selección</h1>
          <p className="body" style={{ marginTop: "1rem" }}>Marcas que contamos cada mes, una campaña inmobiliaria y eventos corporativos rodados para empresas e instituciones. En vertical lo que vive en redes; en panorámico, las películas. <P /></p>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="w">
          <Filter
            className="c-filter"
            tabs={[{ key: "all", label: "Todo" }, ...territories.map((x) => ({ key: x.key, label: x.name }))]}
            items={projects.map((p, n) => ({ key: p.territory, node: <Seq p={p} n={n} /> }))}
          />
        </div>
      </section>
      <Slate />
    </>
  );
}

/* ---------------- Servicios ---------------- */
function Services() {
  const panels = territories.map((x) => {
    const ps = byTerritory(x.key);
    const imgs = x.key === "events" ? [ps[0].stills[1], ps[2].stills[2], ps[4].stills[3]] : x.key === "campaigns" ? [ps[0].poster, ...ps[0].stills] : ps.map((p) => p.poster);
    return (
      <div key={x.key} id={x.key}>
        <div className="hd">
          <div>
            <p className="tc">
              Bobina <b>{x.letter}</b>
            </p>
            <h2 className="cx" style={{ fontSize: "clamp(3rem,1.2rem + 5vw,7rem)", marginTop: ".8rem" }}>{x.name}</h2>
            <p className="body" style={{ marginTop: "1rem" }}>{x.line}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem", marginTop: "1.6rem" }}>
              <Cta to={href("c", "contacto")}>Hablemos</Cta>
              {x.key === "brand" && (
                <a className="lab-cta ghost" href="#packs">
                  <span>Packs mensuales</span>
                  <span aria-hidden>↓</span>
                </a>
              )}
            </div>
          </div>
          <div className="c-strip">
            <div className="fr">
              {imgs.slice(0, 3).map((s) => (
                <Loop key={s} poster={s} alt={`${x.name}: trabajo real`} />
              ))}
            </div>
          </div>
        </div>
        <div className="c-sheetT">
          <div className="r">
            <small>El problema</small>
            <p className="body" style={{ maxWidth: "60ch" }}>{x.problem}</p>
          </div>
          <div className="r">
            <small>Lo que hacemos</small>
            <ul>
              {x.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="r">
            <small>Lo que te llevas</small>
            <ul>
              {x.deliverables.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="r">
            <small>Oficios</small>
            <p>{x.capabilities.join(" · ")}</p>
          </div>
          <div className="r">
            <small>Proyectos</small>
            <p>
              {ps.map((p, i) => (
                <span key={p.slug}>
                  <Link href={href("c", "trabajo")} style={{ color: "inherit" }}>{p.client}</Link>
                  {i < ps.length - 1 ? " · " : ""}
                </span>
              ))}
              {x.key === "campaigns" && <P>Solo un caso documentado: faltan campañas</P>}
            </p>
          </div>
        </div>
      </div>
    );
  });
  return (
    <>
      <section>
        <div className="w">
          <p className="tc">
            <b>● REC</b> · servicios
          </p>
          <h1 className="cx" style={{ fontSize: "clamp(3.4rem,1rem + 8vw,10rem)", marginTop: "1rem" }}>Tres bobinas</h1>
          <p className="body" style={{ marginTop: "1rem" }}>Tres territorios para marcas. Elige uno y verás qué problema resuelve, qué hacemos y qué te llevas. <P /></p>
          <div style={{ marginTop: "2.4rem" }}>
            <ReelTabs tabs={territories.map((x) => ({ id: x.key, small: `Bobina ${x.letter}`, label: x.name }))} panels={panels} />
          </div>
        </div>
      </section>
      <section id="packs" className="c-paper">
        <div className="w">
          <p className="tc">Para marcas que quieren contenido cada mes</p>
          <h2 className="cx" style={{ fontSize: "clamp(2.4rem,1rem + 4vw,5rem)", marginTop: "1rem" }}>Packs mensuales</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="c-packT">
              <thead>
                <tr>
                  <th scope="col">Pack</th>
                  <th scope="col">Para quién</th>
                  <th scope="col">Incluye</th>
                </tr>
              </thead>
              <tbody>
                {packList.map((p) => (
                  <tr key={p.slug}>
                    <td>
                      <b>{p.name.replace(/^Pack /, "")}</b>
                    </td>
                    <td>{p.forWhom}</td>
                    <td>{p.includes.join(" · ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <Slate />
    </>
  );
}

/* ---------------- Estudio ---------------- */
function Studio() {
  const caps = Array.from(new Set(territories.flatMap((x) => x.capabilities)));
  const gets = ["Estrategia y calendario", "Guion de cada pieza", "Material grabado y editado", "Informe mensual"];
  return (
    <>
      <section>
        <div className="w c-who">
          <div className="lab-asset">ASSET PENDIENTE<br />Retrato de Javier Renovell rodando<br />(foto real, no generada)</div>
          <div>
            <p className="tc">
              <b>● REC</b> · quién hay detrás
            </p>
            <h1 className="cx" style={{ marginTop: "1rem" }}>{founder.name}</h1>
            <p className="body" style={{ marginTop: ".6rem" }}>{founder.role}. Estudio creativo de contenido y comunicación visual para marcas, en Valencia.</p>
            <div className="li">
              <p className="tc">Así se presenta en LinkedIn</p>
              <p style={{ marginTop: ".5rem" }}>«{founderHeadline}»</p>
            </div>
            <p className="body" style={{ marginTop: "1.4rem" }}>Detrás de cada pieza hay una persona que entiende tu negocio y responde cuando escribes. <P /></p>
          </div>
        </div>
      </section>
      <section style={{ borderTop: "1px solid var(--rule)" }}>
        <div className="w">
          <p className="tc">Hoja de rodaje · <b>cómo trabajamos</b></p>
          <h2 className="cx" style={{ fontSize: "clamp(2.4rem,1rem + 4vw,5rem)", marginTop: "1rem" }}>Cuatro pasos, siempre los mismos.</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="c-call">
              <thead>
                <tr>
                  <th scope="col">Paso</th>
                  <th scope="col">Qué hacemos</th>
                  <th scope="col">
                    Qué recibes <P>Propuesta</P>
                  </th>
                </tr>
              </thead>
              <tbody>
                {method.map((m, i) => (
                  <tr key={m.k}>
                    <td>{tcode(i)}</td>
                    <td>
                      <b>{m.k}</b>
                      {m.d}
                    </td>
                    <td>{gets[i]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section>
        <div className="w">
          <p className="tc">Oficios · <b>lo que hacemos con nuestras manos</b></p>
          <div className="c-kit">
            {caps.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <p className="body" style={{ marginTop: "1.6rem" }}>{t("es").clients.agencies}</p>
        </div>
      </section>
      <Credits />
      <Slate cta="Hablemos" />
    </>
  );
}

/* ---------------- Contacto ---------------- */
function Contact() {
  return (
    <section>
      <div className="w">
        <p className="tc">
          <b>● REC</b> · contacto
        </p>
        <h1 className="cx" style={{ fontSize: "clamp(3.4rem,1rem + 8vw,10rem)", margin: "1rem 0 2.4rem" }}>Rellena la claqueta</h1>
        <div className="c-contact">
          <div className="c-slate">
            <div className="bar" aria-hidden />
            <LabForm variant="c" territories={territories.map((x) => ({ key: x.key, name: x.name }))} packs={packList} />
          </div>
          <div>
            <p className="tc" style={{ marginBottom: "1rem" }}>¿Prefieres escribir directamente?</p>
            <div className="c-lines">
              <a href={contact.wa}>
                <span className="lab-wa">
                  <WaIcon />
                </span>
                <span>
                  <small>WhatsApp</small>
                  <b>{contact.phone}</b>
                </span>
              </a>
              <a href={`mailto:${contact.email}`}>
                <span className="lab-wa" style={{ background: "transparent", color: "var(--color-bone)", boxShadow: "inset 0 0 0 1px var(--rule)" }}>@</span>
                <span>
                  <small>Email</small>
                  <b>{contact.email}</b>
                </span>
              </a>
              <a href={contact.ig}>
                <span className="lab-wa" style={{ background: "transparent", color: "var(--color-bone)", boxShadow: "inset 0 0 0 1px var(--rule)" }}>IG</span>
                <span>
                  <small>Instagram</small>
                  <b>{contact.igHandle}</b>
                </span>
              </a>
            </div>
            <p className="body" style={{ marginTop: "1.6rem", fontSize: "1rem" }}>Estudio en Valencia. Rodamos donde esté tu marca.<P /></p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CPage({ page }: { page: PageKey }) {
  const View = { home: Home, trabajo: Work, servicios: Services, estudio: Studio, contacto: Contact }[page];
  return (
    <Chrome page={page}>
      <View />
    </Chrome>
  );
}
