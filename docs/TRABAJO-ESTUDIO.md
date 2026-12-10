# Trabajo y Estudio · versión final

Sustituyen a las propuestas del laboratorio (eliminadas del repositorio; siguen en el historial de git, rama `claude/lab-comparison`, commits hasta `4faab73`).

## Código
- Trabajo: `src/views/Work.tsx` (`WorkIndex`), `src/content/work-page.ts` (textos es/en y proyectos), `src/components/work/*`.
- Estudio: `src/views/Studio.tsx`, `src/content/studio-page.ts`, `src/components/studio/MethodCarousel.tsx`.
- Estilos de ambas: `src/components/work/work.css` (clases `wk-*` y `sd-*`; no usar el prefijo `st-`, ya lo usa la Home).
- Cierre oscuro: `ClosingBlock tone="dark"`.

## Paleta: comparación con la identidad real
| Propuesta | Identidad actual (`globals.css`) | Decisión |
|---|---|---|
| Carbón `#0B0B0B` | `--color-ink #0e0d0c` | Se mantiene el de la web (diferencia imperceptible). |
| Crema `#F6F2EA` | `--color-paper #eee8df` (`.on-paper`) | Se mantiene el papel actual; la web ya alterna negro y papel. |
| Naranja `#FF7A00` | `--color-rec #e8833a` | **No se cambia**: es el naranja de marca; `#FF7A00` es más saturado. Sobre crema el texto naranja usa `--color-rec-deep #a14a10` (4,9:1). |
| Gris `#8A8A8A` | `--color-ash #a39c92` (texto sobre negro, 7,4:1) | Se mantiene; `#8A8A8A` baja el contraste sobre negro. |

El ritmo negro/crema de Estudio (hero negro · método crema · dirección negro · equipo crema · cierre negro) usa solo tokens existentes, así que ya es extensible al resto de la web sin tocar la paleta.

## Pendiente (material y decisiones)
- Imágenes de referencia en Estudio (generadas, etiquetadas en la página): `public/media/studio/ref-*.jpg`. Sustituir por fotos reales de cada fase, de Javier Renovell (el retrato **no es él**) y del equipo; después quitar las etiquetas `.sd-ref`.
- Showreel provisional (`public/media/work/reel.mp4`): sustituir por el definitivo y quitar el sello (`workCopy.*.reel.badge`).
- Textos nuevos pendientes de aprobación: «Entregar», «De la idea a la pantalla», línea del hero de Estudio.
- Alcance de 24SHOOTS en Oceans, territorio de Aurum y fichas de Oceans, Alex Navarro y Aurum.
- Portfolio privado: hoy es un enlace `mailto:` a info@24shoots.es. Decidir quién responde y en qué plazo, qué se envía (PDF, enlace privado, Vimeo), aviso de privacidad y si se sustituye por formulario cuando exista la clave de Resend.
- La página de Trabajo ya no lista las 8 fichas de película; enlaza a todas desde «Películas completas».
