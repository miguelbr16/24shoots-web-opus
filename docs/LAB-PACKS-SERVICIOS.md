# Lab · Packs y Servicios (propuesta 2, híbrida)

Rutas (solo laboratorio, `noindex`): `/lab/packs` y `/lab/servicios`.
Las versiones anteriores no se han tocado: **original** (producción, commit `df8f97d`) y **propuesta 1** (commit `45eee8f`, rutas `/packs` y `/servicios`).

## Contenido real usado
- Packs: solo Completo, Audiovisual y Community Management, con `forWhom` y la matriz de `src/content/packs.ts`. Sin precios.
- Servicios: solo Eventos corporativos, Contenido de marca y Campañas, con `line` y los 3 primeros `deliverables` de `src/content/services.ts`.
- Fotos reales: Oceans (`line-brand.jpg`), Aurum (`aurum-1.jpg`), Physem (`physem-2.jpg`), montaje real de la home (`hero-wide.jpg`), `method-camera.jpg`, still de Premios Isabel Ferrer (`stills/03.jpg`).

## Imágenes pendientes
| Dónde | Estado |
|---|---|
| Servicios · Campañas | **IMAGEN PENDIENTE**: no hay material de campaña publicado. |
| Packs · foto de cada tarjeta | Son proyectos reales, pero qué proyecto representa qué pack **no está confirmado** (se muestra el nombre del proyecto como crédito). |

## Textos pendientes de aprobación (marcados en pantalla)
- Packs: entradilla del hero, nota sobre fotos, frase puente a Servicios, título del cierre «¿Hablamos de tu pack?».
- Servicios: entradilla del hero, frase puente a Packs, título del cierre «¿Qué necesitas contar?».
- Los textos de cada área vienen de `services.ts`, que ya figuraba como pendiente de revisión por 24SHOOTS.
- Nota: «Informe mensual» aparece ✓ en Completo; en `packs.ts` consta como sin confirmar.
- Los textos nuevos solo existen en español; en inglés se muestra el mismo texto.

## Decisiones de diseño
- Packs: tres tarjetas del mismo tamaño y peso (sin insignia «todo en uno»). La parte inferior de cada tarjeta es su columna de la comparativa: no hay tarjetas y tabla por separado. Móvil: carrusel táctil con flechas y puntos.
- Servicios: tres composiciones distintas (foto a sangre / foto junto al texto / texto con marco de imagen pendiente). Móvil: tres bloques apilados, cada uno con su composición.
- Fondos alternados: hero oscuro → crema → oscuro. Colores de marca `#e8833a` y `#eee8df`.

## Detalle de pack (`/lab/packs/completo`, `/audiovisual`, `/community`)
Plantilla única: `src/views/lab/LabPackDetail.tsx`. Cada pack solo aporta fotos y la composición de apoyo (trío / ancha / feed vertical).
- Contenido real: descripción = `forWhom` y «Qué incluye» = `includes` (+ extra opcional) de `src/content/packs.ts`. Sin precios, plazos ni cantidades.
- «Informe mensual» no aparece en el detalle (sin confirmar).
- Fotos reales; la asociación foto ↔ pack **no está confirmada** (crédito con el nombre del proyecto).
- Textos nuevos **PENDIENTES DE APROBACIÓN**: «¿Es para tu proyecto?», «Cuéntanos tu idea y te ayudamos a definir la propuesta.», nota de fotos.
- Las tarjetas de `/lab/packs` enlazan con «Ver detalle»; «← Volver a Packs» vuelve a `/lab/packs`. CTA «Hablemos» → `contacto?pack=<slug>`.
- Comprobado: ida y vuelta en escritorio y móvil (36 comprobaciones OK).

## Packs · alternativa B (`/lab/packs-b`, detalle en `/lab/packs-b/<slug>`)
Tarjetas altas con foto real, título encima y «Ver detalle», según la referencia elegida. Móvil: pestañas + carrusel táctil. La comparativa se mantiene debajo en una tabla compacta (las tarjetas ya no listan entregables, así que no se duplica); se puede quitar si se prefiere. Mismos textos pendientes y misma asociación foto ↔ pack sin confirmar. Hero con `method-camera.jpg` (real).

## Packs · alternativa C (`/lab/packs-c`)
Hero cinematográfico (`method-camera.jpg`), tres tarjetas con esquinas redondeadas y sin bordes, y botón naranja «Pedir presupuesto» en cada una. Comparativa debajo y cierre «¿Hablamos de tu pack?» con «Hablemos».
- Botones → `/contacto?pack=<slug>`. El formulario existente (`ContactForm.tsx`) ya lee `?pack=` y envía el pack seleccionado (campo oculto `pack`, línea «Pack» en el correo); no se ha creado ningún formulario nuevo.
- Móvil: carrusel con la siguiente tarjeta asomando, deslizamiento táctil y tres puntos.
- Sin enlaces «Ver detalle» ni «Ver qué incluye». Mismos textos pendientes y misma asociación foto ↔ pack sin confirmar.
- Pruebas: 19 comprobaciones (tarjetas iguales, sin borde/sombra, enlaces, formulario preseleccionado por pack, swipe táctil real, puntos, sin desbordamiento).

## Servicios B (`/lab/servicios-b`, ya publicado como `/servicios`)
Tres tarjetas redondeadas (Eventos corporativos, Contenido de marca, Campañas) con el mismo carrusel que Packs C. Cada botón «Pedir presupuesto» va a `/contacto?servicio=<area>` y el formulario preselecciona el tipo de proyecto. Campañas usa «IMAGEN PENDIENTE» hasta tener material real. Sección «Qué se entrega» tomada de `services.ts`.

## Contacto (`/lab/contacto`, propuesta, NO aplicada a `/contacto`)
- Cabecera con la foto real del montaje y título en versalitas condensadas (mismos textos).
- Tarjeta oscura redondeada de contacto directo (email grande, teléfono · WhatsApp, Instagram, Valencia).
- Formulario sobre fondo crema con campos en caja redondeada, foco visible, estado de error teñido de naranja, chips rellenos al elegir, píldora para el pack/servicio preseleccionado y tarjeta de «Recibido» redondeada.
- En móvil el formulario va primero. Misma lógica y API que el formulario actual; estilos acotados a `.ct-form`.
- Pendiente de aprobación: diseño. Sin clave de Resend los envíos siguen fallando.
