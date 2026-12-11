# Auditoría de la web 24SHOOTS con enfoque de embudo de venta

Fecha: 2026-12-11. Versión revisada: la web de prueba de Cloudflare (`24shoots-web`), noindex, rama `claude/lab-packs-servicios`.
Qué se ha medido: 13 páginas (es + home en inglés + 404) en escritorio (1440 px) y móvil (390 px).
Capturas guardadas en esta carpeta: `hojas/` (una hoja por página y dispositivo; los 140 fotogramas sueltos se retiraron del repositorio, siguen en el historial de Git) y `datos.json` (metadatos, enlaces, peso, tiempos).

Objetivo de la auditoría: que la web atraiga visitantes a la parte alta del embudo, que se pueda seguir trabajándolos con otras estrategias (email, contenido, inbound, redes, anuncios) y que lleguen a comprar y a repetir.

## 1. Resumen ejecutivo

| Fase del embudo | Estado | Nota |
|---|---|---|
| Atraer (descubrimiento) | Débil | La web está bien hecha para quien ya la visita, pero hoy no hay nada que traiga tráfico: sin contenido editorial, sin páginas para búsquedas, sin presencia fuera de Instagram. |
| Interesar | Bueno | La Home D responde a «¿Qué hacéis?» y «¿Podéis ayudarme?», y las tres áreas son claras. |
| Convencer / Demostrar | Medio | Hay 5 casos, método y showreel, pero el showreel es provisional y los vídeos completos no están subidos (los casos enlazan a películas que no existen aún). No hay testimonios, reseñas ni cifras (correcto: no se inventan). |
| Convertir | Medio-bueno | Hay muchos caminos (formulario, email, teléfono, WhatsApp, packs con formulario preseleccionado). Pero **hoy el formulario no envía** (falta la clave de Resend) y no hay forma de medir conversiones. |
| Captar y nutrir (email, retargeting) | Inexistente | Sin suscripción, sin recurso descargable, sin consentimiento de marketing, sin etiqueta de campaña, sin CRM. |
| Fidelizar / recomendar | Inexistente | Sin post-venta, sin petición de reseña, sin área de cliente, sin contenido para clientes. |

Conclusión: la web es un buen **escaparate y cierre**. Falta convertirla en una **máquina de captación**: tráfico en la parte alta, una segunda forma de dejar el contacto para quien aún no está listo para pedir presupuesto, medición, y un circuito de seguimiento.

## 2. Lo que está bien (conservar)

- Posicionamiento claro y coherente en Home, Estudio, Servicios y metadatos (salvo los puntos del apartado 4).
- Tres áreas comerciales visibles desde la Home, cada una con página propia y botón a formulario con el servicio ya elegido.
- Embudo en la Home en el orden correcto, con una pregunta del cliente por sección.
- Técnico: todas las páginas con título, descripción, canonical, hreflang, Open Graph, datos estructurados (ProfessionalService y WebSite), sitemap con 28 URL y `lastmod`. Un solo H1 por página. Sin errores de consola, sin desbordes en móvil, todas las imágenes con texto alternativo.
- Velocidad: la mayoría de páginas pesa 50-700 KB y carga en menos de 0,3 s en local.
- Contacto: formulario corto (2 campos obligatorios), campo honeypot, límite de envíos, WhatsApp flotante que se aparta en móvil, teléfono y email pulsables.
- Páginas legales presentes (privacidad, aviso legal, cookies).

## 3. Auditoría por fase del embudo

### 3.1 ATRAER (parte alta)
Hallazgos:
1. **No hay motor de tráfico.** Todo el contenido es de «escaparate»: Home, Trabajo, Packs, Servicios, Estudio, Contacto. No hay blog, guías, preguntas frecuentes ni páginas pensadas para búsquedas de quien aún no os conoce («vídeo para evento corporativo Valencia», «cuánto cuesta un vídeo corporativo», «contenido para redes de una empresa»).
2. **SEO local sin trabajar fuera de la web.** Hay datos estructurados con Valencia, pero no consta ficha de Google Business Profile ni enlaces desde directorios.
3. **Presencia en redes limitada a Instagram.** Para eventos corporativos (cliente B2B) falta LinkedIn, y vídeo largo en YouTube o Vimeo.
4. **La web hoy no está indexable** (`noindex` y `robots: Disallow /`). Es correcto mientras es una vista previa, pero debe cambiar el día del lanzamiento (paso pendiente de tu confirmación).
5. **Descripción de la Home desfasada.** Sigue con «estrategia, vídeo, foto y redes para marcas, negocios y personas». Ya no coincide con el posicionamiento.
6. **Inglés incoherente.** `/en` conserva la Home antigua («We think it. We shoot it.») con título y descripción antiguos, y `/en/packs` y `/en/services` muestran los textos nuevos en español. Para atraer tráfico internacional hay que completar la traducción o no indexar el inglés hasta tenerla.
7. **No hay páginas propias para cada pack** en la web real (solo existen en el laboratorio), así que se pierde la oportunidad de posicionar cada oferta.

### 3.2 INTERESAR
- Bien: Home D, Servicios, tres páginas de servicio con texto largo (unas 430 palabras en eventos).
- Mejorable: las páginas de **Contenido de marca** y **Campañas** tienen menos material visual propio: la foto de Campañas es provisional y no hay un caso real de campaña.
- Falta una página de **preguntas frecuentes** (precios orientativos, plazos, qué necesito preparar, cómo se trabaja con eventos de un día), que resuelve objeciones y posiciona en buscadores.

### 3.3 CONVENCER y DEMOSTRAR
- 5 casos reales con fotogramas nítidos: buena base.
- **Problema importante:** los vídeos completos no están alojados (`NEXT_PUBLIC_FILM_BASE` sin configurar, almacenamiento R2 pendiente). Las páginas de caso enlazan películas que todavía no se pueden ver. Es la prueba más fuerte y hoy no funciona.
- **Showreel provisional** («montaje de prueba»), visible en Home y Trabajo.
- Sin testimonios, logos autorizados ni cifras: bien por no inventarlos, pero es el hueco de confianza principal. Hay que pedirlos a clientes reales.
- La información de dirección es solo «Javier Renovell · Fundador». Sin más datos confirmados no se puede reforzar la confianza en las personas. Pendiente: foto real, equipo y texto aprobado.
- Los packs no muestran precios ni «desde». Es una decisión válida, pero quien compara pide una orientación; se podría ofrecer un rango o «qué influye en el presupuesto».

### 3.4 CONVERTIR
Bien: formulario corto, servicio o pack preseleccionado, varios canales.
Fallos y riesgos:
1. **El formulario no entrega leads hoy** (sin clave de Resend: el visitante ve «No se ha podido enviar»). Es el fallo más grave para ventas: cada visita interesada se pierde.
2. **No hay página de «gracias»** con su propia dirección web. El éxito se muestra en la misma página, así que no se puede medir como objetivo en analítica ni lanzar una secuencia posterior.
3. **No se confirma al visitante.** El correo va solo al equipo (con `reply_to` del visitante). No hay respuesta automática de «hemos recibido tu mensaje, te respondemos en…», que es uno de los mayores elevadores de confianza en servicios.
4. **No hay origen de la visita.** El formulario no guarda de dónde viene (buscador, Instagram, anuncio, email) ni etiquetas de campaña. Sin eso no se sabe qué estrategia trae clientes.
5. **Solo hay un compromiso alto:** pedir presupuesto. Quien aún no está listo no tiene otra salida (ver 3.5).
6. **Sin consentimiento de marketing.** El formulario solo informa de que usarán los datos para responder. Para enviar boletines o seguimiento hay que pedir consentimiento aparte, de forma opcional y con casilla sin marcar.
7. La franja «Qué pasa después» (en la Home) promete «una persona del equipo» responde. Hay que cumplirlo con un tiempo de respuesta real.

### 3.5 CAPTAR Y NUTRIR (media y baja intención)
No existe nada de esto hoy:
- Sin suscripción a un boletín.
- Sin recurso a cambio de un email (guía o plantilla).
- Sin retargeting (no hay etiquetas de anuncios).
- Sin segmentación ni CRM de contactos.
- Sin calendario de reunión (un botón «Reserva una llamada de 20 minutos» puede captar a quien no quiere rellenar un formulario largo).

### 3.6 FIDELIZAR
No existe nada de esto hoy:
- Sin proceso de petición de reseña o testimonio tras la entrega.
- Sin «material del proyecto» para el cliente (entrega, descargas) ni zona de cliente.
- Sin contenido para clientes actuales (novedades, ideas, calendario de contenidos).
- Sin programa de recomendación.
- La web podría apoyar la recurrencia con los packs de servicio continuado (Community Management, Audiovisual), pero hoy no explica cómo se renueva, se amplía o se pasa de un pack a otro (confirmar condiciones con vosotros).

## 4. Medición y base técnica del marketing

1. **Analítica:** solo `@vercel/analytics` y solo cuando la web se sirve desde Vercel. En Cloudflare **no hay analítica**. Se pierde toda la medición del embudo.
2. **Eventos:** el código marca botones con `data-track` (clics en llamadas a la acción, WhatsApp, packs, casos), pero no se encontró ningún código que los recoja y los envíe. Hoy esos eventos no llegan a ninguna herramienta.
3. **Conversiones:** no hay evento de «formulario enviado», «clic en teléfono», «clic en WhatsApp» ni «clic en email», ni página de gracias.
4. **Banner de cookies:** no lo hay (correcto mientras solo haya analítica sin cookies). En cuanto se añadan etiquetas de publicidad o analítica con cookies, hará falta consentimiento previo.
5. **Etiquetas de campaña (UTM):** el formulario no las conserva.
6. **Imagen para compartir:** hay una imagen genérica por defecto. Casos y servicios podrían tener la suya.
7. **Peso de página:** la página de eventos corporativos transfiere 1,3-1,5 MB y la Home en inglés 2,4 MB en escritorio; conviene revisarlas antes del lanzamiento (el peso en móvil afecta al posicionamiento y a la conversión).

## 5. Estrategias de marketing recomendadas por fase

| Fase | Canal | Acción concreta | Qué necesita la web |
|---|---|---|---|
| Atraer | SEO local y de servicio | 3 páginas de servicio ya existen; añadir una página por cada búsqueda clave («vídeo corporativo Valencia», «fotografía de eventos corporativos Valencia», «contenido para redes de empresas»). Preguntas frecuentes. | Estructura de blog o recursos y plantillas de página. |
| Atraer | Marketing de contenido | 1-2 artículos al mes basados en proyectos reales: «cómo preparar el vídeo de tu evento», «qué entregar tras un congreso», «guion de un vídeo de aniversario». Cada caso se convierte en artículo + clips para redes. | Sección de contenido, formato de caso ampliado. |
| Atraer | Redes sociales | Instagram (ya existe), LinkedIn de empresa y de dirección (B2B), YouTube o Vimeo para películas completas. | Enlaces en pie y datos estructurados; incrustar vídeos. |
| Atraer | Publicidad de pago | Búsqueda local (Google Ads) para eventos y vídeo corporativo; retargeting a quien vio Servicios o Packs. | Analítica, píxel y consentimiento, páginas de destino por anuncio. |
| Atraer | Relaciones y directorios | Ficha de Google Business Profile, directorios de eventos y de proveedores audiovisuales de Valencia, colaboraciones con agencias y productoras (ya se cita que trabajáis dentro de equipos de agencias). | Página para agencias y colaboradores. |
| Interesar | Recurso gratuito | Guía descargable («Checklist para grabar tu evento corporativo») a cambio de email. | Formulario de suscripción y consentimiento, página de agradecimiento. |
| Convencer | Prueba social | Pedir a 2-3 clientes reales una frase y permiso de uso del logo; vídeo corto de cliente. Subir las películas completas. | Alojamiento de vídeo (R2), sección de testimonios. |
| Convertir | Reservar llamada | Botón «Reserva una llamada de 20 min» además del formulario. | Calendario enlazado. |
| Convertir | Respuesta automática | Email al visitante: confirmación, plazo de respuesta y 2-3 enlaces útiles (casos, cómo trabajamos). | Resend configurado y plantilla. |
| Nutrir | Email marketing | Secuencia de 3-4 correos tras suscribirse o pedir presupuesto sin cerrar: caso real, cómo trabajamos, preguntas frecuentes, invitación a llamar. Boletín mensual corto con un proyecto. | Herramienta de email, consentimiento, baja fácil. |
| Cerrar | Propuesta | Plantilla de propuesta con alcance, entregables y plazos (usando el contenido ya aprobado de Packs y Servicios). Seguimiento a los 3 y 7 días. | CRM sencillo (hoja o herramienta gratuita). |
| Fidelizar | Post-venta | Encuesta corta y petición de reseña tras la entrega; página de entrega con los archivos; propuesta de la siguiente pieza al mes siguiente. | Página privada de entrega o enlace, modelo de petición de reseña. |
| Fidelizar | Recomendación | Pedir presentación a otro cliente de su sector; condiciones propias a definir por vosotros. | Sin cambios web. |

## 6. Prioridades

### Lanzamiento (bloquea ventas)
1. Configurar Resend para que el formulario entregue los mensajes (y probarlo con un envío real).
2. Añadir analítica con eventos de conversión (formulario enviado, teléfono, WhatsApp, email, clic en presupuesto) y una página de «gracias».
3. Subir las películas completas (R2) y quitar el enlace a vídeos que no existen.
4. Actualizar título y descripción de la Home y de la Home en inglés; decidir si el inglés se indexa ya o más adelante.
5. Sustituir el showreel provisional o marcarlo bien hasta tenerlo.
6. Cambiar `noindex` y `robots` el día del lanzamiento, con tu confirmación expresa, y dar de alta el sitio en Google Search Console.

### Primeras semanas (parte alta y captación)
7. Respuesta automática al visitante tras el formulario.
8. Guardar el origen de la visita y las etiquetas de campaña en cada contacto.
9. Ficha de Google Business Profile y perfiles de LinkedIn y YouTube/Vimeo, enlazados desde la web.
10. Preguntas frecuentes y una primera guía descargable con suscripción por email.
11. Dos o tres artículos basados en casos reales.

### Siguientes meses (nutrir y fidelizar)
12. Secuencia de correos y boletín mensual.
13. Testimonios y permisos de logo de clientes reales.
14. Reserva de llamada.
15. Anuncios de búsqueda local y retargeting, con consentimiento de cookies.
16. Circuito de post-venta con petición de reseña y propuesta de continuidad.

## 6b. KPI por fase y cómo se registran cada mes

Hay decenas de KPI posibles. Para un estudio pequeño conviene **pocos, accionables y que alguien mire de verdad**. Los del curso, colocados en el embudo:

| Fase | KPI | Qué responde | Dónde se saca | Estado hoy |
|---|---|---|---|---|
| Atraer | Tráfico web (visitas) | ¿Nos encuentra gente? | Cloudflare Web Analytics | Activo (vista previa) |
| Atraer | Tráfico de referencia / origen | ¿De dónde llegan: Google, Instagram, otras webs? | Cloudflare Web Analytics (referrers) | Activo |
| Atraer | Menciones en redes | ¿Hablan de la marca? | Instagram (manual) | Manual |
| Atraer | Me gusta, comentarios, compartidos | ¿Funciona el contenido social? | Estadísticas de Instagram | Manual |
| Interesar | Duración de la visita y rebote | ¿Leen o se van? | Cloudflare (visitas y rebote; tiempo no exacto) | Parcial |
| Interesar | Proporción de clics (CTR) en «Pedir presupuesto» y «Ver trabajo» | ¿El mensaje empuja a avanzar? | Requiere registrar clics | Pendiente |
| Convencer | Visualizaciones y duración del vídeo | ¿Ven el showreel y los casos? | Requiere alojar las películas y medir | Pendiente |
| Convertir | Contactos recibidos (envíos del formulario) | ¿Cuánta gente pide presupuesto? | Visitas a `/gracias` + correos recibidos | Listo al activar Resend |
| Convertir | Mensajes directos, WhatsApp y llamadas | Contactos por otras vías | WhatsApp y teléfono (manual) | Manual |
| Convertir | Tasa de conversión (contactos ÷ visitas) | ¿La web convierte? | Cálculo mensual | Calculable |
| Convertir | Ventas (presupuestos cerrados) | ¿Se convierte en dinero? | Hoja de seguimiento propia | Manual |
| Fidelizar | Comentarios de clientes y repetición | ¿Vuelven o recomiendan? | Hoja de seguimiento, mensaje a clientes | Manual |
| Fidelizar | Seguidores e interacciones | ¿Crece la relación? | Estadísticas de Instagram | Manual |

Para cambiar sentimientos y creencias sobre la marca, los KPI útiles son comentarios, menciones y respuesta de los clientes; la web sola no los mide.

### Qué mirar primero (5 KPI)
1. Visitas por origen.
2. Contactos enviados y tasa de conversión (visitas a `/gracias` ÷ visitas totales).
3. Clics en WhatsApp y llamadas.
4. Presupuestos enviados y cerrados.
5. Clientes que repiten o recomiendan.

### Cómo se registran periódicamente
| Ritmo | Qué se hace | Tiempo | Quién |
|---|---|---|---|
| **Semanal** | Mirar en Cloudflare: visitas, origen y páginas más vistas. Apuntar los contactos nuevos en la hoja de seguimiento (de dónde vinieron). | 10 min | Equipo 24SHOOTS |
| **Mensual** | Rellenar la fila del mes (tabla de abajo): web, redes, contactos, presupuestos, ventas. Escribir 3 líneas: qué funcionó, qué no, qué probamos el mes siguiente. | 30–45 min | Equipo 24SHOOTS (con ayuda para el informe) |
| **Trimestral** | Revisar objetivos, retirar KPI que no sirven y añadir los que falten. | 1 h | Dirección |

**Hoja de seguimiento mensual** (una fila por mes; puede ser una hoja de cálculo compartida):

| Mes | Visitas | Origen principal | Contactos (formulario) | WhatsApp/llamadas | Conversión | Presupuestos enviados | Cerrados | Ventas (€) | Clientes que repiten | Notas |
|---|---|---|---|---|---|---|---|---|---|---|
| (ejemplo) | | | | | | | | | | |

Reglas para que se mantenga en el tiempo:
- Una sola hoja, un solo responsable y un día fijo del mes.
- Cada contacto nuevo se apunta con su origen (Google, Instagram, recomendación, otro). Sin esto no se sabe qué canal vende.
- No añadir KPI nuevos hasta que los cinco principales se rellenen tres meses seguidos.
- Mejoras que automatizarían esto (siguiente fase): registrar clics en botones y llamadas, guardar el origen del contacto en el correo del formulario y enviar un resumen mensual automático.

## 7. Qué NO se ha podido comprobar (límites de esta auditoría)
- Posición real en Google, tráfico, competidores y palabras clave con volumen: la web no está indexada, así que no hay datos reales. Las búsquedas sugeridas son hipótesis a validar con una herramienta de palabras clave.
- Rendimiento medido por Lighthouse o datos de usuarios reales (Core Web Vitals): las cifras de peso y tiempo son de una prueba local y de carga única.
- Entrega real del formulario (sin clave de envío) y tiempo de respuesta comercial.
- Cumplimiento legal definitivo (RGPD, cookies): requiere revisión de una persona responsable cuando se añadan analítica con cookies, píxeles o boletín.
- Estado de la ficha de Google Business Profile y de las redes: no consta en el repositorio.

## 8. Datos por página (resumen de `datos.json`, escritorio)

| Página | Palabras | Peso (KB) | Llamadas a la acción | Formulario |
|---|---|---|---|---|
| Home | 403 | 669 | 7 | Sí |
| Trabajo | 248 | 448 | 4 | No |
| Caso (Huhtamaki) | 177 | 351 | 4 | No |
| Packs | 250 | 217 | 7 | No |
| Servicios | 272 | 75 | 7 | No |
| Servicio (eventos) | 429 | 1.352 | 4 | No |
| Estudio | 209 | 115 | 4 | No |
| Contacto | 149 | 53 | 3 | Sí |
| Home (inglés) | 895 | 2.465 | 5 | No |
