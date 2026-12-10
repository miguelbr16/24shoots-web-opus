# 24SHOOTS — Laboratorio de comparación: A (antes) · B (tu propuesta) · C (propuesta Claude)

Rama: `claude/lab-comparison`. Ruta: `/lab/24shoots-comparison`. Fecha: 10-12-2026.
Es un laboratorio aislado: no cambia ninguna página de la web y no se indexa (noindex).

**Preview:** https://24shoots-lab.miguelborrasroig.workers.dev/lab/24shoots-comparison. Es un Worker propio (`24shoots-lab`, configurado en `wrangler.lab.jsonc`), separado del preview `24shoots-web` y de producción.

Para publicarlo esta rama pasa a **Next.js 16.5.1**: OpenNext ya no compila Next 15, que está fuera de soporte. También se actualizan `@opennextjs/cloudflare` 1.20.20, Wrangler 4 y la configuración de ESLint (configuración plana nativa). La regla nueva `react-hooks/set-state-in-effect` queda como aviso. La web real pasa sus 24 pruebas de interacción y la revisión de accesibilidad y maquetación con Next 16.

Para volver a publicar:

```bash
npm run cf:build && npx opennextjs-cloudflare deploy -c wrangler.lab.jsonc
```

## Cómo abrirlo

```bash
git checkout claude/lab-comparison
npm ci
npm run build && npm start
# abre http://localhost:3000/lab/24shoots-comparison
```

- **Selector de página:** Home, Trabajo, Servicios, Estudio y Contacto.
- **Selector de versiones:** A, B y C; se pueden activar o desactivar para comparar dos o tres a la vez.
- **Selector de dispositivo:** escritorio 1440 o móvil 390.
- **Lado a lado:** en pantallas anchas se ven las versiones elegidas lado a lado. En un móvil, una cada vez, con pestañas.
- **Pantalla completa** (Esc cierra) y **Abrir ↗:** abren la versión B o C en una pestaña.
- **La URL guarda el estado.** Por ejemplo, `?p=trabajo&v=bc&d=mob` abre Trabajo con B y C en móvil. Al cambiar de página se mantienen las versiones elegidas.
- **A** son las capturas originales de la auditoría, sin modificar: se desplazan dentro del marco. En Servicios, A muestra la lista y una página de servicio.
- **B y C** son prototipos navegables. Sus enlaces internos llevan a la misma versión. Funcionan:
  - el filtro de Trabajo;
  - los carruseles;
  - los menús móviles;
  - el formulario, con validación y una confirmación de prototipo; no envía nada;
  - el índice con visor y las pestañas de Servicios de C.
- **Archivos:**
  - Prototipos: `src/lab/compare/`.
  - Rutas: `src/app/[locale]/lab/24shoots-comparison/`.
  - Capturas de A: `public/lab/compare/a/`.

## Posicionamiento aplicado en B y C

- Identificación: «Estudio creativo de contenido y comunicación visual para marcas».
- Tres territorios: **Brand Content**, **Campañas** y **Eventos corporativos**.
- La web actual (A) usa en la Home 4 líneas: Marcas y redes, Negocios, Personas y documental, Eventos. B y C las sustituyen por los 3 territorios.
  - Oceans, Physem y Alex Navarro → Brand Content.
  - Aurum → Campañas. **Asignación pendiente de confirmar.**

---

## B — Tu propuesta: decisiones

Una evolución de la web actual que conserva su estructura y personalidad.

| Página | Qué hace B |
|---|---|
| **Home** | Mantiene el montaje en vídeo de fondo. Encima:<br>• etiqueta con el posicionamiento;<br>• «Tu marca ya tiene algo que contar»;<br>• línea de oferta;<br>• «Hablemos» y «Ver trabajo»;<br>• barra con los 3 territorios.<br>Debajo:<br>• «Trabajo seleccionado» en mosaico: Oceans en vertical, Huhtamaki en panorámico y Aurum, Physem y Alex. En móvil es un carrusel con margen, contador y puntos;<br>• los 3 territorios con imagen real;<br>• el método en 4 pasos sobre papel crema, con texto legible y sin ilustraciones diminutas;<br>• los clientes;<br>• el cierre naranja. |
| **Trabajo** | Introducción directa y filtro por territorio con contador. Cada proyecto se compone según su formato:<br>• vertical: tríptico de vídeo y dos fotos;<br>• evento: panorámico.<br>Cada ficha lleva territorio, tipo, trabajo realizado (solo si está documentado; si no, marcado como pendiente), piezas, fecha y con quién. |
| **Servicios** | Los 3 territorios en una sola página, con un submenú fijo. Cada territorio lleva:<br>• una tira de 3 imágenes reales;<br>• qué problema resuelve, qué hacemos y qué te llevas (textos actuales de la web);<br>• sus proyectos;<br>• «Hablemos» y, en Brand Content, los packs.<br>Al final van los packs mensuales. |
| **Estudio** | Posicionamiento y bloque del fundador:<br>• foto marcada como **ASSET PENDIENTE**;<br>• nombre y cargo;<br>• su titular de LinkedIn, atribuido como tal.<br>Después, el método de 4 pasos, los oficios, la nota de agencias, los clientes y el cierre. |
| **Contacto** | Dos columnas:<br>• contacto directo: WhatsApp, email e Instagram;<br>• formulario corto: territorio, nombre, email, empresa y mensaje. La pregunta de pack aparece **solo si eliges Brand Content**. |
| **Global** | En móvil, la burbuja de WhatsApp se sustituye por una **barra inferior fija** con «Hablemos» y WhatsApp. La página reserva su altura (comprobado: 74 px de espacio para una barra de 72 px), así que no tapa contenido. |

## C — Propuesta Claude: «Sala de montaje»

**Idea:** la web se comporta como el material de trabajo de un estudio audiovisual: tira de película, hoja de contactos, claqueta, línea de tiempo y créditos.

**Por qué:**
- Es un universo propio de 24SHOOTS (rodar y montar) que ninguna agencia de marketing puede copiar.
- Convierte la identidad oscura y cinematográfica en estructura, no en decoración.
- Cada recurso tiene una función:
  - la tira de película presenta los 3 territorios;
  - la hoja de contactos prueba la capacidad de producción;
  - la claqueta ordena los datos de cada proyecto;
  - la línea de tiempo cuenta el método;
  - los créditos muestran los clientes.

| Página | Qué hace C |
|---|---|
| **Home** | Primera pantalla partida:<br>• a la izquierda, el posicionamiento como titular («Contenido y comunicación visual para marcas.»), la oferta y los CTA;<br>• a la derecha, una tira de película con los 3 territorios, cada uno con su vídeo real y su enlace.<br>Justo después va «Selección», un índice de proyectos con visor grande: al pasar por una fila, el visor muestra ese trabajo. En móvil, cada fila lleva miniatura.<br>Después:<br>• hoja de contactos sobre papel con 12 fotogramas reales de Huhtamaki: «Un rodaje, muchas piezas»;<br>• territorios como «bobinas A, B y C»;<br>• método como línea de tiempo con timecode;<br>• clientes como créditos;<br>• cierre con una claqueta. |
| **Trabajo** | «Selección» con filtro tipo selector de bobina. Cada proyecto es una secuencia:<br>• los verticales, en tira de película;<br>• las películas de evento, en formato cinemascope 2.39:1 con timecode.<br>Los datos van en una claqueta, solo con lo documentado. |
| **Servicios** | «Tres bobinas»: pestañas para ver un territorio cada vez, más corto y enfocado. Se puede enlazar directo a una (`#events`). Cada bobina tiene:<br>• tira de 3 imágenes;<br>• «hoja de rodaje» con el problema, lo que hacemos, lo que te llevas, oficios y proyectos.<br>Los packs van en una tabla sobre papel. |
| **Estudio** | Empieza por la persona:<br>• retrato marcado como **ASSET PENDIENTE**;<br>• Javier Renovell y su cargo;<br>• «Así se presenta en LinkedIn».<br>El método va como hoja de rodaje: paso, qué hacemos y qué recibes; esta columna está marcada como propuesta. Después, los oficios como lista de equipo y los clientes como créditos. |
| **Contacto** | «Rellena la claqueta»: el formulario corto vive dentro de una claqueta. Al lado, líneas directas grandes: WhatsApp, email e Instagram. |
| **Global** | Sin elementos flotantes: WhatsApp y «Hablemos» van **en la cabecera** en todos los tamaños. El naranja se reserva para REC, el corte y la acción. |

---

## Diferencias concretas entre B y C

| Tema | B · Tu propuesta | C · Propuesta Claude |
|---|---|---|
| Primer impacto | Vídeo a pantalla completa con texto encima: emoción primero | Titular de posicionamiento y tira con los 3 territorios: claridad primero, con el vídeo en la tira |
| Qué se entiende en 3 segundos | Que es un estudio audiovisual; la oferta llega en la línea siguiente | Qué hace, para quién y en qué 3 territorios, sin hacer scroll |
| Portfolio en la Home | Mosaico de 5 piezas (visual, tipo galería) | Índice tipo programa con visor (editorial, escalable a más proyectos) |
| Prueba de producción | Implícita en las imágenes | Explícita: hoja de contactos de un solo rodaje |
| Servicios | Página larga con los 3 territorios visibles (bueno para leer de corrido y para buscadores) | Pestañas: un territorio cada vez, página más corta |
| Método | Bloque crema con 4 columnas (continuista) | Línea de tiempo con timecode; vertical en móvil |
| Estudio | Fundador como bloque intermedio | Fundador como apertura de la página |
| Contacto en móvil | Barra fija inferior (siempre a mano para el pulgar) | En la cabecera (nunca tapa nada) |
| Ritmo visual | Negro continuo con un bloque crema | Alterna negro y papel (hoja de contactos, packs) |
| Riesgo | Más continuista: puede no diferenciarse lo suficiente de la web actual | Más conceptual: hay que mantener la metáfora con disciplina para que no se vuelva un disfraz |

**Longitud** (pantallas de scroll; A son las capturas de la auditoría):

| Página | A escritorio | B escritorio | C escritorio | A móvil | B móvil | C móvil |
|---|---|---|---|---|---|---|
| Home | 13,3 | 5,3 | 5,8 | 10,6 | 5,1 | 7,7 |
| Trabajo* | 4,4 | 6,6 | 7,0 | 6,6 | 9,5 | 10,5 |
| Servicios | 1,8 + 3,2 por servicio | 5,5 (los 3 territorios) | 3,4 | 1,9 + 4,1 por servicio | 8,0 | 4,5 |
| Estudio | 3,9 | 4,0 | 3,8 | 3,8 | 4,5 | 5,5 |
| Contacto | 1,5 | 1,1 | 1,6 | 2,6 | 2,2 | 2,4 |

\*Trabajo crece en B y C porque pasa de 5 a 9 proyectos.

---

## Assets reales utilizados

| Asset | Origen | Dónde |
|---|---|---|
| Montaje de apertura (`hero-wide`, `hero-tall`) | Cortes de trabajos reales (`scripts/media/home.mjs`) | B Home |
| Oceans: reel del interior y fotos (estantería, detalle, rótulo) | Instagram de Oceans (permiso confirmado por 24SHOOTS) | B y C |
| Physem: reel «Off Season» y 2 fotos | Instagram de Physem | B y C |
| Aurum: loop con dron y 2 fotogramas | `archive/media/instagram/ig-reel-9` | B y C |
| Alex Navarro: loop y 2 fotogramas | `archive/media/instagram/ig-reel-4` | B y C |
| 5 películas de evento: portadas, fotogramas y previews | `public/media/<caso>/` | B y C |
| Hoja de contactos de Huhtamaki (12 fotogramas) | `public/media/huhtamaki-50/sheet` | C Home |
| Textos de servicios (problema, enfoque, entregables, oficios), packs, nota de agencias, método | `src/content/` (web actual) | B y C |
| Titular de LinkedIn de Javier Renovell | Perfil público de LinkedIn | B y C Estudio, atribuido como tal |

**No hay** imágenes generadas, de stock, métricas ni testimonios.

## Assets y datos pendientes

- **Foto real de Javier Renovell**, rodando o con un cliente. Hoy sale como ASSET PENDIENTE.
- **Fotos del equipo** y de rodaje (making-of).
- **Originales sin compresión** de Oceans, Physem, Aurum y Alex Navarro. Lo actual viene de Instagram.
- **Más casos de Campañas.** Solo está Aurum, y su asignación a Campañas está pendiente de confirmar.
- **Confirmar el trabajo realizado en Oceans** («Estrategia y contenido mensual»; está marcado como pendiente).
- **Permisos de nombre e imagen** de todos los clientes (punto ya abierto).
- **Aprobación de los textos nuevos**, todos marcados «Texto propuesto · pendiente de aprobación».
- **Fichas de caso** para los 4 proyectos de marca: en el laboratorio solo están en el índice.

---

## Problemas de la auditoría: resueltos y pendientes

| Hallazgo | B | C |
|---|---|---|
| F2 Home y Servicios con ofertas distintas | ✅ 3 territorios en todas las páginas | ✅ igual |
| F3 Trabajo solo con eventos | ✅ 9 proyectos y filtro | ✅ 9 proyectos y filtro |
| F4 Estudio con el método antiguo y sin persona | ✅ método de 4 pasos y fundador (foto pendiente) | ✅ fundador como apertura; método como hoja de rodaje |
| F5 Carrusel pegado al borde | ✅ margen de 16 px (medido), contador y puntos | ✅ sin carrusel: lista con miniaturas |
| F6 WhatsApp tapa texto | ✅ barra inferior con espacio reservado | ✅ en la cabecera; sin flotantes |
| F7 Ilustraciones del método ilegibles | ✅ solo texto legible | ✅ línea de tiempo legible |
| F8 La primera pantalla no dice qué es | ✅ etiqueta, oferta y CTA | ✅ titular de posicionamiento y territorios |
| F9 Servicios sin imágenes | ✅ tira de imágenes y proyectos | ✅ tira de imágenes y proyectos |
| F10 Formulario mal clasificado | ✅ por territorio; pack solo en Brand Content | ✅ igual |
| F11 Pie con posicionamiento antiguo | ✅ | ✅ |
| F12 Home larga | ✅ de 13,3 a 5,3 pantallas | ✅ de 13,3 a 5,8 pantallas |
| F13 Logo recortado | ✅ se evita el recorte | ✅ igual |
| F15 Etiquetas muy pequeñas | ⚠️ 12 px en los rótulos; 10,5–11 px en las marcas «pendiente» y las etiquetas sobre imagen | ⚠️ 11–12 px en timecodes y metadatos (decorativos, pero revisar) |

**Siguen pendientes** (fuera del laboratorio):
- **F1:** las películas no se reproducen; hay que activar R2.
- **F14:** el enlace de idioma; el laboratorio no tiene versión en inglés.
- Pruebas en iPhone, Android y Safari reales.
- Auditoría completa con lector de pantalla.
- Versión en inglés de B y C.
- Página de Packs y fichas de caso nuevas.

**Comprobado en local** (Chromium, 1440, 1920 y 390 px):
- 19 pruebas de interacción, todas superadas: entorno de comparación, filtros, formulario, pestañas, visor, margen del carrusel y barra móvil.
- Sin errores de consola.
- Sin scroll horizontal en ninguna página de B ni de C.

---

## Recomendación: qué combinar

No elijo ganadora por puntos. Por criterio de marca, claridad y conversión, combinaría así:

1. **Estructura y primer impacto de C.** El posicionamiento como titular y los 3 territorios en la tira de película resuelven F8 mejor que el texto sobre vídeo, sin perder el material real. Si se quiere la emoción del montaje de B, puede ir dentro de la tira o como fondo del bloque siguiente.
2. **Portfolio de C** («Selección» con visor) en Home y Trabajo. Escala mejor cuando haya más proyectos y da a cada uno el formato que le corresponde: vertical en tira y película en cinemascope. Las fichas con datos tipo claqueta son más fáciles de leer que una lista.
3. **Hoja de contactos de C.** Es la prueba de capacidad de producción más clara, y es material real.
4. **Servicios de B** (los 3 territorios en una página larga con submenú fijo), con el formato «hoja de rodaje» de C. Así todo el contenido queda visible para leer de corrido y para buscadores, sin pestañas que lo oculten.
5. **Contacto en móvil: la barra inferior de B.** Lleva el CTA siempre al pulgar y está comprobado que no tapa contenido. **En escritorio, la cabecera de C** con WhatsApp y «Hablemos».
6. **Estudio de C** (empezar por la persona), en cuanto haya foto real de Javier. Sin foto, el bloque intermedio de B resiste mejor el placeholder.
7. **Formulario:** el mismo en las dos versiones (corto, por territorio y con el pack solo si aplica). El marco de claqueta de C es opcional: aporta carácter, pero no cambia la conversión.
8. **Del conjunto:** el naranja solo para REC, corte y acción (C), y el bloque naranja de cierre de la web actual (B), que ya funciona como cierre en todas las páginas.

Lo siguiente: elegir esta combinación (o la que decidas tras ver el laboratorio) y llevarla a las páginas reales en una rama, con los textos aprobados y los assets pendientes.

---

## Alternativa D · Trabajo + Estudio

Rutas: `/lab/24shoots-comparison/d/trabajo` y `/lab/24shoots-comparison/d/estudio`. En el comparador se activa con «D · Alternativa D» (`?p=trabajo&v=abcd`). D solo existe para Trabajo y Estudio; Servicios y Contacto enlazan a B. A, B y C no se han modificado.

Archivos: `src/lab/compare/D.tsx` (maquetación), `src/lab/compare/d-data.ts` (todas las imágenes y textos, con la lista de sustitución en la cabecera), `src/lab/compare/dui.tsx` (solicitud de portfolio privado, prototipo que no envía nada), estilos `.vd` / `.d-*` en `lab.css`.

### Material real usado (por archivo)

| Bloque | Archivo |
|---|---|
| Trabajo · apertura | `/media/imperia-scm/stills/07.jpg` |
| Huhtamaki | `/media/huhtamaki-50/stills/01.jpg` + `preview.mp4/webm` · ficha `/trabajo/huhtamaki-50` |
| Oceans Social Club | `/media/home/oceans-reel.{jpg,mp4,webm}`, `oceans-shelf.jpg`, `oceans-detail.jpg` |
| Alex Navarro | `/media/home/alex-2.jpg` |
| Aurum Capital Properties | `/media/home/aurum-loop.{jpg,mp4,webm}` |
| Imperia SCM | `/media/imperia-scm/stills/06.jpg` + `preview.mp4/webm` · ficha `/trabajo/imperia-scm` |
| Showreel general (nuevo) | `/media/lab/reel-general.{mp4,jpg}`: 16:9, 18 s, cortes de 1,8 s de los previews de los 5 eventos y los loops verticales de Oceans, Aurum, Alex y Physem (verticales con bandas negras) |
| Selecciones por territorio | `/media/lab/reel-brand.*`, `/media/lab/reel-events.*` |
| Estudio · collage | `gala-esport-manises/stills/07.jpg`, `home/oceans-shelf.jpg`, `premios-isabel-ferrer/stills/03.jpg`, `home/physem-1.jpg` |
| Grabar | `/media/home/method-camera.jpg` |
| Entregar | `huhtamaki-50/stills/09.jpg`, `home/oceans-reel.jpg`, `home/oceans-detail.jpg` |

### Marcadores de posición

- **Showreel general**: montaje de muestra; está pendiente la versión final.
- **Selección «Campañas»**: «MATERIAL PENDIENTE». Solo hay un proyecto (Aurum), y en la web real se oculta.
- **Preparar**: «MATERIAL PENDIENTE», a falta de un guion o plan de rodaje real. No se usan fotos que no lo sean.
- **Javier Renovell**: «FOTOGRAFÍA REAL PENDIENTE». Solo aparecen el nombre y «Fundador».
- **Equipo y rodajes**: 5 imágenes **TEMPORALES** (`/media/lab/temp-rodaje-*.jpg`). Son fotogramas de las películas de Premios Innovación Valencia (9,5 s, 16,5 s, 68,3 s) y de Imperia SCM (3,5 s, 24,5 s), y muestran el montaje técnico del evento con el equipo de MAS Events. **No son fotos del equipo de 24SHOOTS**, y así lo dice la nota interna. No se usan stock ni IA.
- **Portfolio privado**: falta decidir quién responde y en qué plazo.
- **Entregar**: el texto está pendiente de aprobación.

### Justificación de diseño

- **Trabajo** enseña una selección y no un catálogo: 5 proyectos con escalas distintas. Huhtamaki va en cinemascope a todo el ancho. Oceans combina un vertical grande con dos fotos. Alex Navarro es una imagen alta desplazada. Aurum es un vertical pequeño junto a Imperia en 16:9.
- Cada caso muestra solo datos que ya están en la web. Solo enlazan a ficha los proyectos que tienen una real.
- El orden es apertura → casos → showreel → «Hay más detrás de cámara» → cierre. La acción principal es pedir el portfolio privado.
- **Estudio** pone el estudio antes que la persona. El método Pensar → Preparar → Grabar → Entregar se cuenta como una secuencia editorial con ejemplos reales; donde no hay imagen, no se pone ninguna.
- «Medición y optimización» queda fuera de D: pertenece al seguimiento de los servicios mensuales.

### Lista de sustitución

Todo se cambia en `src/lab/compare/d-data.ts`:

- `team.images[*].src` → fotos reales de making-of.
- `founder.photo` → foto real de Javier.
- `reel.general` → showreel final.
- `reel.slots[campaigns].src` → selección de Campañas cuando haya material.
- `steps[Preparar].missing` → sustituir por `media` con el guion o plan real.

---

## Alternativa E · Trabajo y Estudio

Rutas: `/lab/24shoots-comparison/e/trabajo` y `/e/estudio`. En el comparador: `?p=trabajo&v=cde` y `?p=estudio&v=cde`. Servicios y Contacto enlazan a B. A, B, C y D no se han modificado.

Archivos: `src/lab/compare/E.tsx`, `src/lab/compare/eui.tsx` (visor y showreel), `src/lab/compare/e-data.ts` (material, textos, fuentes y lista de sustitución) y los estilos `.ve` / `.e-*` en `lab.css`.

### Trabajo

Estructura de ChatGPT como evolución de C: apertura → índice de 5 proyectos con visor → showreel provisional → «Hay más detrás de cámara» con solicitud de portfolio privado → «Hablemos de tu próximo proyecto». Todo el material es real; las imágenes generadas del boceto de Trabajo no se usan.

**Revisión final (visibilidad, showreel, textos, portfolio):**

1. **Cinco proyectos visibles sin interactuar.** El índice muestra una miniatura real de cada proyecto, una cabecera «5 proyectos · Elige uno para verlo» y la flecha «Siguiente» nombra el proyecto que viene. La apertura enlaza «Ver los 5 proyectos». En móvil, el índice es una tira horizontal con las 5 miniaturas; el activo siempre queda visible. Se cambia de proyecto con clic, al pasar el ratón o con el teclado. Longitud: 3,7 pantallas en escritorio, 4,4 en móvil.
2. **Showreel provisional.** Antetítulo «Showreel · montaje provisional», sello sobre el vídeo «Provisional · no es el showreel oficial», botón «Ver montaje provisional» y nota interna «Sustituir por el showreel definitivo». El vídeo solo carga al pulsar.
3. **Textos y etiquetas con fuente.** Cada proyecto muestra «Fuente: …» (textos de `src/content/story.ts` o ficha de `src/content/cases.ts`). Retirado respecto a la primera versión de E:
   - etiqueta «Brand Content» en Oceans y Alex (era una inferencia: la web actual no asigna territorios);
   - la duración «3:15» de Alex (sin fuente);
   - títulos propios del laboratorio (se usan los de la web actual).
   Solo llevan etiqueta Huhtamaki («Evento corporativo») e Imperia («Congreso corporativo»), que es la que figura en su ficha. Oceans lleva nota «Alcance del trabajo pendiente de confirmar · sin ficha publicada»; Alex y Aurum, «Sin ficha publicada».
4. **Portfolio privado.** El botón abre un formulario (email + mensaje opcional) que valida y confirma, pero **no envía nada**. Falta decidir:
   - quién recibe las solicitudes (¿info@24shoots.es? ¿otra bandeja?) y por qué vía técnica (Resend pendiente de clave);
   - quién responde y en qué plazo, y si el mensaje de confirmación promete ese plazo;
   - qué se envía: PDF, enlace privado, Vimeo con contraseña…; y si caduca;
   - si se pide sector, empresa o tipo de proyecto para filtrar;
   - aviso de privacidad (RGPD): finalidad, conservación y casilla de aceptación;
   - protección contra spam (honeypot o similar).

| Proyecto | Composición | Archivos | Acento | Fuente del texto |
|---|---|---|---|---|
| Oceans Social Club | tríptico | `home/oceans-reel.*`, `oceans-shelf.jpg`, `oceans-detail.jpg` | dorado | `story.ts` |
| Huhtamaki | cinemascope + 2 fotogramas | `huhtamaki-50/preview.*`, `stills/01, 05, 09` | azul | `cases.ts` |
| Alex Navarro | pareja desplazada | `home/alex-2.jpg`, `home/alex-loop.*` | lila | `story.ts` |
| Aurum Capital Properties | torre vertical + fachada | `home/aurum-loop.*`, `home/aurum-2.jpg` | terracota | `story.ts` |
| Imperia SCM | película 16:9 + 2 fotogramas | `imperia-scm/preview.*`, `stills/04, 06, 08` | cian | `cases.ts` |

Otro material: apertura `gala-esport-manises/stills/07.jpg`; showreel `/media/lab/reel-general.mp4` con portada `reel-general-e.jpg` (Premios Isabel Ferrer); detrás de cámara `home/method-camera.jpg` (Imperia SCM).

Descartes: `home/aurum-1.jpg` (texto quemado «mucho espacio») e `imperia-scm/stills/03.jpg` (rótulo con nombre).

**Móvil propio (boceto móvil de ChatGPT).** El móvil ya no repite el escritorio; el escritorio no cambia.
- Apertura más corta y sin «Ver los 5 proyectos»: los proyectos aparecen enseguida.
- Índice en fichas «01 Oceans · 02 Huhtamaki · 03 Alex · 04 Aurum · 05 Imperia»: las cinco caben en una fila de 390 px. Los nombres cortos están en `short` (`e-data.ts`).
- Flechas sobre las imágenes y cambio de proyecto deslizando el dedo.
- «Ver proyecto» como botón con borde, solo en las dos fichas que existen.
- Showreel en fila (texto + miniatura con sello «Provisional»).
- «Detrás de cámara» sin imagen, con botón de borde.
- Cierre con título y botón en una fila.
- Longitud: 2,4 pantallas (antes 4,4).
- Del boceto no se usan los textos inventados de Oceans («Reels del interior», «Fotografía de espacio y detalle») ni el título «24SHOOTS REEL».

### Estudio

Estructura de ChatGPT: Estudio → Cómo trabajamos (Pensar → Preparar → Grabar → Entregar) → Dirección (Javier Renovell, Fundador) → Equipo y rodajes → «¿Tienes un proyecto en mente?».

- **Hero con material real**: fotograma de Imperia SCM (`imperia-scm/stills/02.jpg`). La imagen generada de ChatGPT (persona con sudadera 24SHOOTS) no se usa.
- **Imágenes de referencia generadas (por decisión tuya, para ver el efecto)**: recortadas del boceto de ChatGPT en `public/media/lab/ref/`. Todas llevan la etiqueta «Imagen de referencia · generada · sustituir». Son de baja resolución y **no pueden publicarse**.
- **Retrato**: `ref-javier.jpg` lleva la etiqueta «Retrato de referencia generado · no es Javier Renovell · sustituir por foto real». Junto al nombre solo figura «Fundador», sin biografía.
- **Textos**: Pensar, Preparar y Grabar usan los textos del método de la web actual. Entregar y el texto de Equipo y rodajes son propuesta, marcados «pendiente de aprobación».
- **Color**: antetítulos interiores en gris; el naranja queda para el CTA y las marcas internas.

| Imagen de referencia | Sustituir por |
|---|---|
| `ref/ref-pensar.jpg` | reunión o briefing real |
| `ref/ref-preparar.jpg` | guion o plan de rodaje real (escaneado o captura) |
| `ref/ref-grabar.jpg` | foto de rodaje real del equipo |
| `ref/ref-entregar.jpg` | captura de montaje o entrega real |
| `ref/ref-javier.jpg` | foto real de Javier Renovell |
| `ref/ref-equipo-1..3.jpg` | making-of real del equipo |

### Pendiente (E)

- Showreel definitivo.
- Alcance de 24SHOOTS en Oceans.
- Territorio de Aurum.
- Fichas de Oceans, Alex Navarro y Aurum.
- Decisiones del portfolio privado (lista de arriba).
- Fotos reales: 4 pasos, Javier y making-of.
- Aprobación de los textos de Entregar y Equipo y rodajes.

### Notas técnicas

- E usa `<div class="e-main">` porque el layout del sitio ya tiene `<main id="main">`. B, C y D anidan un segundo `<main>`; no se ha tocado para no modificarlas.
- El test antiguo «c: filtro de trabajo (9 → 1)» ha quedado obsoleto: C Trabajo ya no tiene filtro.
