import Link from "next/link";
import { Chrome } from "./B";
import { href, projects, territories } from "./data";
import { Loop, Swiper } from "./ui";
import { PortfolioRequest } from "./wsui";

/**
 * Trabajo · "selección + showreels + portfolio bajo petición".
 * Not everything filmed goes on the web: a few featured cases, one showreel per territory made
 * from fragments of real work, client names only, and a private selection on request.
 */

const P = ({ children = "Texto propuesto · pendiente de aprobación" }: { children?: string }) => <span className="lab-pending">{children}</span>;
const R = "/media/lab/";
const reels = [
  { k: "brand", name: "Brand Content", from: "Oceans Social Club · Physem VLC · Alex Navarro", src: "reel-brand" },
  { k: "campaigns", name: "Campañas", from: "Aurum Capital Properties", src: "reel-campaigns" },
  { k: "events", name: "Eventos corporativos", from: "Huhtamaki · Imperia SCM · Generalitat · Ajuntaments", src: "reel-events" },
];
const pick = (s: string) => projects.find((p) => p.slug === s)!;
const terr = (k: string) => territories.find((t) => t.key === k)!.name;

/** One line per featured case: what the case proves (pending approval). */
const feats = [
  { slug: "oceans", what: "Estrategia y contenido mensual para un local que acaba de abrir", main: true },
  { slug: "huhtamaki-50", what: "Un aniversario de 50 años contado en minuto y medio" },
  { slug: "alex-navarro", what: "Un documental corto sobre un deportista joven", still: "/media/home/alex-1.jpg" },
  { slug: "aurum", what: "Vídeo por propiedad, con dron, para vender en redes" },
  { slug: "imperia-scm", what: "Un congreso tecnológico con la estética de la marca" },
];

function Case({ slug, what, main, still }: { slug: string; what: string; main?: boolean; still?: string }) {
  const p = pick(slug);
  const media =
    p.format === "vertical" ? (
      <span className={`ws-media v ${main ? "main" : ""}`}>
        <Loop poster={still ?? p.poster} src={still ? undefined : p.loop} alt={`${p.client}: ${p.title}`} />
        {main && p.stills.slice(0, 2).map((s) => <Loop key={s} poster={s} alt={`${p.client}, fotograma`} />)}
      </span>
    ) : (
      <span className="ws-media h">
        <Loop poster={p.stills[3] ?? p.poster} src={p.loop} alt={`${p.client}: ${p.title}`} />
      </span>
    );
  return (
    <Link href="#" className={`ws-case ${main ? "main" : ""}`}>
      {media}
      <span className="ws-tag">
        {terr(p.territory)}
        {p.territoryPending && " · pendiente"}
      </span>
      <span className="ws-cl">{p.client}</span>
      <span className="ws-what">{what}</span>
      <span className="ws-go">Ver caso →</span>
    </Link>
  );
}

export function WorkSelect() {
  const others = projects.filter((p) => !feats.some((f) => f.slug === p.slug)).map((p) => p.client);
  return (
    <Chrome page="trabajo">
      <section className="ws-intro">
        <div className="w">
          <h1 className="h-xl">Trabajo</h1>
          <div>
            <p className="lead">Una selección de lo que hacemos. No está todo: hay más trabajo que te enseñamos en privado, según tu sector. <P /></p>
            <div className="ws-ctas">
              <a className="lab-cta" href="#portfolio">
                <span>Pide el portfolio completo</span>
                <span aria-hidden>↓</span>
              </a>
              <Link className="b-link" href={href("b", "contacto")}>
                O cuéntanos tu proyecto →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="rule ws-reels">
        <div className="w">
          <div className="b-sec-h">
            <div>
              <p className="k">Showreels</p>
              <h2 className="h-l" style={{ marginTop: ".8rem" }}>Un showreel por territorio.</h2>
            </div>
            <p className="k" style={{ maxWidth: "34ch" }}>Montajes de muestra con fragmentos de trabajos reales · versión final pendiente</p>
          </div>
          <div className="ws-reel-grid">
            {reels.map((r) => (
              <figure key={r.k} className="ws-reel">
                <span className="ws-reel-media">
                  <Loop poster={`${R}${r.src}.jpg`} src={{ webm: `${R}${r.src}.mp4`, mp4: `${R}${r.src}.mp4` }} alt={`Showreel de ${r.name}`} />
                  <span className="ws-play" aria-hidden>
                    ▶
                  </span>
                  <span className="ws-dur">Showreel</span>
                </span>
                <figcaption>
                  <b>{r.name}</b>
                  <span>{r.from}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="ws-reel-m">
            <Swiper label="Showreels">
              {reels.map((r) => (
                <figure key={r.k} className="ws-reel">
                  <span className="ws-reel-media">
                    <Loop poster={`${R}${r.src}.jpg`} src={{ webm: `${R}${r.src}.mp4`, mp4: `${R}${r.src}.mp4` }} alt={`Showreel de ${r.name}`} />
                    <span className="ws-play" aria-hidden>
                      ▶
                    </span>
                    <span className="ws-dur">Showreel</span>
                  </span>
                  <figcaption>
                    <b>{r.name}</b>
                    <span>{r.from}</span>
                  </figcaption>
                </figure>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      <section className="rule">
        <div className="w">
          <div className="b-sec-h">
            <div>
              <p className="k">Casos destacados</p>
              <h2 className="h-l" style={{ marginTop: ".8rem" }}>Cinco proyectos que lo explican.</h2>
            </div>
            <p className="k">5 de muchos · se renuevan cada temporada</p>
          </div>
          <div className="ws-cases">
            {feats.map((f) => (
              <Case key={f.slug} {...f} />
            ))}
          </div>
        </div>
      </section>

      <section className="rule">
        <div className="w ws-also">
          <p className="k">También han trabajado con nosotros</p>
          <p className="b-clients" style={{ fontSize: "clamp(1.3rem,1rem + 1.4vw,2.2rem)" }}>
            {others.map((c, i) => (
              <span key={c}>
                {c}
                {i < others.length - 1 && <i> / </i>}
              </span>
            ))}
          </p>
          <p className="k" style={{ marginTop: "1rem" }}>Solo nombramos clientes con permiso <P>Lista pendiente de confirmar</P></p>
        </div>
      </section>

      <section id="portfolio" className="ws-req">
        <div className="w ws-req-grid">
          <div>
            <p className="k" style={{ color: "#0e0d0c" }}>Portfolio bajo petición</p>
            <h2 className="h-c">¿Quieres ver más de tu sector?</h2>
            <p style={{ marginTop: "1rem", fontSize: "1.1rem", maxWidth: "40ch" }}>
              Algunos trabajos no se publican. Dinos a qué te dedicas y te enviamos por email una selección privada con proyectos parecidos a lo que necesitas.
            </p>
          </div>
          <PortfolioRequest />
        </div>
      </section>
    </Chrome>
  );
}
