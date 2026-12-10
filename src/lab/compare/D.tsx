import Link from "next/link";
import { contact, href } from "./data";
import { cases, dHref, founder, opening, privatePortfolio, reel, steps, studio, team, type DCase, type DPage } from "./d-data";
import { PrivateRequest } from "./dui";
import { Loop, MenuToggle } from "./ui";

/**
 * Alternative D · Trabajo + Estudio (brief relayed from ChatGPT, decisions of 10-12-2026).
 * Editorial, dark, few words. Real material only; what is missing is shown as MATERIAL PENDIENTE.
 * Media and copy live in d-data.ts so each piece can be replaced without touching the layout.
 */

const P = ({ children = "Texto propuesto · pendiente de aprobación" }: { children?: string }) => <span className="lab-pending">{children}</span>;

function Chrome({ page, children }: { page: DPage; children: React.ReactNode }) {
  const nav: [string, string][] = [
    [dHref("trabajo"), "Trabajo"],
    [href("b", "servicios"), "Servicios"],
    [dHref("estudio"), "Estudio"],
    [href("b", "contacto"), "Contacto"],
  ];
  return (
    <div className="vd">
      <p className="lab-tag">
        <span><b>D · ALTERNATIVA D</b> — solo Trabajo y Estudio; Servicios y Contacto enlazan a B</span>
        <span>Marcas naranjas: notas internas, no salen en la web</span>
      </p>
      <header className="d-h">
        <Link href={href("b", "home")} className="d-logo" aria-label="24SHOOTS, inicio">24SHOOTS</Link>
        <nav aria-label="Principal">
          {nav.map(([h, n]) => (
            <Link key={n} href={h} aria-current={h === dHref(page) ? "page" : undefined}>{n}</Link>
          ))}
        </nav>
        <Link href={href("b", "contacto")} className="d-h-cta">Hablemos</Link>
        <span className="d-h-menu">
          <MenuToggle>
            {nav.map(([h, n]) => <Link key={n} href={h}>{n}</Link>)}
          </MenuToggle>
        </span>
      </header>
      <main>{children}</main>
      <footer className="d-f">
        <span>24SHOOTS · Valencia</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <span>{contact.phone}</span>
      </footer>
    </div>
  );
}

const Idx = ({ n, t }: { n: string; t: string }) => (
  <p className="d-idx"><span>{n}</span>{t}</p>
);

function Caption({ c, n }: { c: DCase; n: string }) {
  return (
    <div className="d-cap">
      <span className="d-n">{n}</span>
      <div>
        <h3>{c.client}</h3>
        <p className="d-t">{c.title}</p>
        <ul>
          {c.type && <li>{c.type}</li>}
          {c.facts.map((f) => <li key={f}>{f}</li>)}
        </ul>
        {c.link ? (
          <a className="d-more" href={c.link} target="_blank" rel="noopener">Ver ficha del proyecto →</a>
        ) : (
          <span className="lab-pending">Sin ficha publicada · no se enlaza</span>
        )}
      </div>
    </div>
  );
}

function Close({ title, cta }: { title: React.ReactNode; cta: string }) {
  return (
    <section className="d-close">
      <h2>{title}</h2>
      <div>
        <Link className="d-cta" href={href("b", "contacto")}>
          <span>{cta}</span>
          <span aria-hidden>→</span>
        </Link>
        <p className="d-alt">
          <a href={`mailto:${contact.email}`}>{contact.email}</a> · {contact.phone}
        </p>
      </div>
    </section>
  );
}

function Trabajo() {
  const { huhtamaki: hu, oceans: oc, alex: al, aurum: au, imperia: im } = cases;
  return (
    <>
      {/* 01 Apertura */}
      <section className="d-open">
        <Loop poster={opening.image} alt={opening.imageNote} className="d-open-img" />
        <div className="d-open-txt">
          <Idx n="01" t="Apertura" />
          <h1>{opening.title}</h1>
          <p>{opening.text}</p>
        </div>
        <span className="d-credit">{opening.imageNote}</span>
      </section>

      {/* 02 Cinco proyectos */}
      <section className="d-sec">
        <div className="d-w">
          <Idx n="02" t="Cinco proyectos" />
        </div>

        <article className="d-c d-c-hu">
          <Loop poster={hu.poster} src={hu.loop} alt={`${hu.client}: ${hu.title}`} className="d-scope" />
          <div className="d-w"><Caption c={hu} n="01" /></div>
        </article>

        <article className="d-w d-c d-c-oc">
          <Loop poster={oc.poster} src={oc.loop} alt={`${oc.client}: reel del interior`} className="d-v" />
          <div className="d-stack">
            {oc.extra!.map((s) => <Loop key={s} poster={s} alt={`${oc.client}, fotografía`} />)}
          </div>
          <Caption c={oc} n="02" />
        </article>

        <article className="d-w d-c d-c-al">
          <Caption c={al} n="03" />
          <Loop poster={al.poster} alt={`${al.client}: ${al.title}`} className="d-tall" />
        </article>

        <div className="d-w d-c-pair">
          <article className="d-c d-c-au">
            <Loop poster={au.poster} src={au.loop} alt={`${au.client}: ${au.title}`} className="d-v" />
            <Caption c={au} n="04" />
          </article>
          <article className="d-c d-c-im">
            <Loop poster={im.poster} src={im.loop} alt={`${im.client}: ${im.title}`} className="d-wide" />
            <Caption c={im} n="05" />
          </article>
        </div>
      </section>

      {/* 03 Showreel */}
      <section className="d-sec d-reel">
        <div className="d-w">
          <Idx n="03" t="Showreel" />
          <figure className="d-reel-main">
            <Loop poster={reel.general.poster} src={{ webm: reel.general.mp4, mp4: reel.general.mp4 }} alt="Showreel de 24SHOOTS" />
            <figcaption>
              <span>Showreel 24SHOOTS</span>
              <span className="lab-pending">{reel.general.note}</span>
            </figcaption>
          </figure>
          <div className="d-slots">
            <p className="k">Selecciones por territorio · solo si hay material suficiente</p>
            <div>
              {reel.slots.map((s) =>
                s.src ? (
                  <figure key={s.k}>
                    <Loop poster={`${s.src}.jpg`} src={{ webm: `${s.src}.mp4`, mp4: `${s.src}.mp4` }} alt={`Selección ${s.name}`} />
                    <figcaption>{s.name}</figcaption>
                  </figure>
                ) : (
                  <figure key={s.k} className="off">
                    <span className="lab-asset">MATERIAL PENDIENTE<br />{s.why}<br />Oculto en la web hasta tenerlo</span>
                    <figcaption>{s.name}</figcaption>
                  </figure>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 04 Portfolio privado */}
      <section id="portfolio" className="d-sec d-priv">
        <div className="d-w d-priv-in">
          <Idx n="04" t="Portfolio privado" />
          <h2>{privatePortfolio.title}</h2>
          <div>
            <p className="d-lead">{privatePortfolio.text}</p>
            <PrivateRequest cta={privatePortfolio.cta} email={contact.email} />
            <p className="k" style={{ marginTop: "1rem" }}><P>Pendiente: quién responde y en qué plazo</P></p>
          </div>
        </div>
      </section>

      {/* 05 Cierre */}
      <Close title="Hablemos de tu próximo proyecto" cta="Hablemos" />
    </>
  );
}

function Estudio() {
  return (
    <>
      {/* 01 El estudio */}
      <section className="d-st">
        <div className="d-w d-st-in">
          <div className="d-st-txt">
            <Idx n="01" t="El estudio" />
            <h1>Estudio</h1>
            <p className="d-lead">{studio.text}</p>
          </div>
          <div className="d-col">
            {studio.collage.map((m, i) => (
              <figure key={m.src} className={`m${i}`}>
                <Loop poster={m.src} alt={m.alt} />
                <figcaption>{m.note}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 02 Cómo trabajamos */}
      <section className="d-sec">
        <div className="d-w">
          <Idx n="02" t="Cómo trabajamos" />
          <p className="d-flow" aria-label="Pensar, preparar, grabar, entregar">
            {steps.map((s, i) => (
              <span key={s.k}>{s.k}{i < steps.length - 1 && <i aria-hidden> → </i>}</span>
            ))}
          </p>
          <ol className="d-steps">
            {steps.map((s) => (
              <li key={s.k} className={`d-step s-${s.k.toLowerCase()}`}>
                <div className="d-step-t">
                  <span className="d-n">{s.n}</span>
                  <h3>{s.k}</h3>
                  <p>{s.d} {s.pending && <P />}</p>
                </div>
                {s.missing && (
                  <div className="d-step-m">
                    <span className="lab-asset" style={{ aspectRatio: "16/7" }}>MATERIAL PENDIENTE<br />{s.missing}<br />Sin imagen hasta tenerlo</span>
                  </div>
                )}
                {s.media.length > 0 && (
                  <div className="d-step-m">
                    {s.media.map((m) => (
                      <span key={m.src} style={{ aspectRatio: m.r }}>
                        <Loop poster={m.src} alt={m.alt} />
                      </span>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 Dirección */}
      <section className="d-sec">
        <div className="d-w d-dir">
          <Idx n="03" t="Dirección" />
          {founder.photo ? (
            <Loop poster={founder.photo} alt={founder.name} className="d-dir-ph" />
          ) : (
            <span className="lab-asset d-dir-ph">FOTOGRAFÍA REAL PENDIENTE<br />Javier Renovell · sin retrato artificial</span>
          )}
          <div>
            <h3>{founder.name}</h3>
            <p className="k">{founder.role}</p>
          </div>
        </div>
      </section>

      {/* 04 Equipo y rodajes */}
      <section className="d-sec">
        <div className="d-w">
          <Idx n="04" t={team.title} />
          <div className="d-team">
            {team.images.map((m, i) => (
              <figure key={m.src} className={`t${i}`}>
                <Loop poster={m.src} alt={m.alt} />
                <span className="d-temp">{team.note}</span>
              </figure>
            ))}
          </div>
          <p className="d-temp-src"><b>Nota interna · no se publica.</b> {team.source}</p>
        </div>
      </section>

      {/* 05 Cierre */}
      <Close title={<>¿Tienes un proyecto en mente?<br />Hablemos</>} cta="Hablemos" />
    </>
  );
}

export function DPage({ page }: { page: DPage }) {
  return <Chrome page={page}>{page === "trabajo" ? <Trabajo /> : <Estudio />}</Chrome>;
}

