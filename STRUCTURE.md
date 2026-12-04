# Estructura del sitio

Web estática hecha con Astro 7, en **inglés (Reino Unido) en la raíz** y en **español de España bajo `/es/`**. Cada página en español tiene su gemela en inglés; `hreflang`, el selector ES/EN y el sitemap enlazan cada página con su gemela (ver "Versión en español" más abajo).

La landing sigue existiendo como resumen: cada sección enlaza a su página (Programmes → `/programmes/`, Destinations → `/destinations/`, Work → `/work/`, Team → `/team/`, agencias → `/for-agencies/`, brief → `/request-a-proposal/`).

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Textos de la landing (EN / ES) | `src/i18n/en.ts`, `src/i18n/es.ts` (tipos en `types.ts`) |
| Secciones de la landing | `src/components/sections/`, montadas en `src/components/Landing.astro` |
| Contenido de las páginas interiores | `src/content/<colección>/*.md`: `programmes`, `destinations`, `work`, `blog`, `pages` |
| Campos de cada tipo de página | `src/content.config.ts` |
| Plantillas (rutas) | `src/pages/programmes/`, `destinations/`, `work/`, `blog/`, `[...slug].astro` (páginas sueltas), `404.astro` |
| Layouts | `src/layouts/Base.astro` (head, SEO, banner de cookies), `PageLayout.astro` (páginas interiores) |
| Componentes de las páginas interiores | `src/components/page/` (`PageHero`, `PageSection`, `CardGrid`, `LinkList`, `FactRows`, `PostList`, `Breadcrumbs`, `CtaBand`, `RequestForm`) |
| Cabecera y pie | `src/components/sections/Header.astro`, `Footer.astro` |
| Menú, pie y enlaces | `src/i18n/en.ts` (`href`, `destinationLinks`, `header.nav`, `footer.columns`) |
| URLs y categorías del blog | `src/lib/content.ts` |
| Datos estructurados | `src/lib/seo.ts` |
| Redirecciones | `astro.config.mjs` (`redirects`) |
| Teléfono, email, WhatsApp y URL del endpoint de los formularios | `src/data/site.ts` |
| Qué páginas están publicadas | `scripts/lib/published.mjs` |

Los marcadores `[PENDIENTE: …]` y `[DATO A CONFIRMAR: …]` se resaltan en amarillo en toda la web (`Txt.astro` para los textos del código, `src/lib/rehype-pending.mjs` para el Markdown).

## Cómo añadir

Copia un archivo existente de la misma carpeta y cambia el contenido. El nombre del archivo es la URL.

- **Programa:** `src/content/programmes/<slug>.md`. Para que salga en el menú y en el pie, añádelo también a `services` en `src/i18n/en.ts`.
- **Destino:** `src/content/destinations/<país>/<ciudad>.md` (por ejemplo `spain/barcelona.md`). Para el menú y el pie, añádelo a `destinationLinks` en `en.ts`; para el formulario, a la lista de destinos de `RequestForm.astro` y usa el mismo valor en `requestSlug`. Portugal, Italia y Chequia no tienen página de país: redirigen a `/destinations/`.
- **Caso:** `src/content/work/<slug>.md`. Rellena `programme` y `destination` con el id de un programa y de un destino: son los filtros de `/work/`. Sin nombres de cliente ni de evento, sin fechas exactas y con cifras redondeadas.
- **Artículo:** `src/content/blog/<slug>.md`. La categoría es una de `industry-news`, `our-projects`, `visits-events`, `destination-guides`. `linkedin_url` e `instagram_url` son opcionales y muestran los botones "See it on LinkedIn / Instagram".
- **Página suelta:** `src/content/pages/<slug>.md` con un `template` (`agencies`, `team`, `legal`, `contact`, `request`, `thanks`). Los índices de sección usan `template: hub`.

## De draft a published

Cada archivo de contenido tiene `status: "draft"` o `status: "published"`.

- **draft:** la página lleva `<meta name="robots" content="noindex">`, no entra en el sitemap y solo aparece en los listados de las compilaciones de revisión.
- **published:** se indexa y entra en el sitemap, y las preguntas frecuentes y los artículos generan sus datos estructurados (FAQPage, Article).

Para publicar una página:

1. Sustituye todos los `[PENDIENTE: …]` de su archivo, incluida la meta description (150-160 caracteres).
2. Cambia `status` a `"published"`.
3. Compila con `ALLOW_INDEXING=true npm run build` y comprueba con `ALLOW_INDEXING=true npm run check:dist`. La comprobación falla si una página publicada aún tiene pendientes.

Sin `ALLOW_INDEXING=true`, todo el sitio es `noindex`, `robots.txt` lo prohíbe todo y no hay sitemap. La página de agradecimiento (`/request-a-proposal/thank-you/`) es `noindex` siempre.

## Reglas de contenido

- Toda página nueva se escribe en inglés y se traduce a `/es/` (ver "Versión en español").
- No se inventa nada: lo no confirmado se escribe como `[PENDIENTE: …]`.
- Discreción total con los clientes: ni nombres ni logos, ni nombres de eventos, ni testimonios con nombre, ni fechas exactas. Casos por tipo de grupo, país y reto, con cifras redondeadas.
- No se habla de comisiones, tarifas netas ni costes con clientes o agencias.
- Fotos de personas: solo marcadores de posición hasta que haya permiso.

## Formulario, cookies y analítica

- **Formularios:** `/request-a-proposal/` (propuesta) y `/contact/` (consulta general). Los dos envían con `fetch` a `/api/send-form.php` (`public/api/`, script PHP propio para IONOS) que manda un email a hola@ y minerva@. Reglas de validación en `src/lib/request-form.ts` (se repiten en el PHP), envío y mensajes en `src/lib/form-client.ts`, estilos en `src/styles/form.css`. Anti-spam: campo trampa, tiempo mínimo de 3 s y límite por IP. En `astro dev` responde `scripts/dev-form-simulator.mjs` (no entra en el build). Instrucciones de subida y prueba: `docs/README-formularios.md`. La propuesta premarca los destinos con `?destination=barcelona,madrid`.
- **Cookies:** el sitio no usa analítica ni banner de consentimiento. Si algún día se añade analítica, hay que volver a pedir consentimiento antes de cargarla y actualizar `/cookies-policy/`.
- **UTM:** las etiquetas `utm_*` de la primera visita se guardan en `sessionStorage` y viajan con el formulario.

## Antes del lanzamiento

Además de los `[PENDIENTE]` de cada página (lista más abajo):

- Imagen para redes sociales (1200 × 630). Sin ella, las tarjetas de Open Graph y Twitter salen sin imagen.
- Organization JSON-LD: faltan logo, dirección postal y redes (`sameAs`); `src/layouts/Base.astro`.
- Endpoint del formulario y herramienta de analítica.
- Textos legales revisados por un profesional (privacidad, cookies, aviso legal).
- Revisión humana de los textos en español marcados en el informe de la versión ES (textos legales, cifras, nombres de sectores, biografías).
- Redirecciones 301 en el servidor: en la compilación estática son páginas con `meta refresh` y canonical.
- La landing conserva `[DATO A CONFIRMAR: condiciones para agencias: tarifas netas o comisión]` en la tarjeta de agencias: es un recordatorio interno, pero se ve en la página y la regla es no hablar de comisiones con agencias. Hay que sustituirlo por un texto sin cifras.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila en `dist/` |
| `npm run check:dist` | Comprueba la compilación (reglas de la landing y de las páginas interiores, SEO, privacidad) |
| `npm run list:pending` | Lista páginas, plantillas, estado y pendientes de la compilación actual |

---

## Instantánea (13 de noviembre de 2026)

Generada con `npm run list:pending` sobre una compilación normal. Para refrescarla, vuelve a ejecutar el comando.

### Páginas

| URL | Plantilla | Estado | Pendientes propios |
| --- | --- | --- | --- |
| `/` | Landing | published (landing) | 34 |
| `/404.html` | 404 | noindex | 1 |
| `/blog/` | Section index | draft | 5 |
| `/blog/category/destination-guides/` | Blog category | draft | 4 |
| `/blog/category/industry-news/` | Blog category | draft | 3 |
| `/blog/category/our-projects/` | Blog category | draft | 3 |
| `/blog/category/visits-events/` | Blog category | draft | 3 |
| `/blog/example-article/` | Article | draft | 7 |
| `/contact/` | Page | draft | 4 |
| `/cookies-policy/` | Page | draft | 3 |
| `/destinations/` | Section index | draft | 4 |
| `/destinations/spain/sevilla/` | Destination (city) | draft | 18 |
| `/destinations/spain/bilbao/` | Destination (city) | draft | 18 |
| `/destinations/spain/alicante/` | Destination (city) | draft | 18 |
| `/destinations/italy/milan/` | Destination (city) | draft | 18 |
| `/destinations/portugal/lisbon/` | Destination (city) | draft | 18 |
| `/destinations/spain/` | Destination (country) | draft | 19 |
| `/destinations/spain/barcelona/` | Destination (city) | draft | 19 |
| `/destinations/spain/madrid/` | Destination (city) | draft | 18 |
| `/destinations/spain/mallorca/` | Destination (city) | draft | 18 |
| `/destinations/spain/valencia/` | Destination (city) | draft | 18 |
| `/es/` | Landing | published (landing) | 35 |
| `/for-agencies/` | Page | draft | 3 |
| `/legal-notice/` | Page | draft | 3 |
| `/privacy-policy/` | Page | draft | 3 |
| `/programmes/` | Section index | draft | 4 |
| `/programmes/incentive-travel/` | Programme | draft | 21 |
| `/programmes/meetings-congresses/` | Programme | draft | 20 |
| `/programmes/special-events-gala-dinners/` | Programme | draft | 20 |
| `/programmes/team-building/` | Programme | draft | 20 |
| `/request-a-proposal/` | Page | draft | 4 |
| `/request-a-proposal/thank-you/` | Page | draft | 3 |
| `/team/` | Page | draft | 6 |
| `/work/` | Section index | draft | 7 |
| `/work/example-case/` | Case | draft | 11 |

### Redirecciones

| Origen | Destino |
| --- | --- |
| `/about/` | `/team/` |
| `/case-studies/` | `/work/` |
| `/destinations/czech-republic/` | `/destinations/` |
| `/destinations/italy/` | `/destinations/` |
| `/destinations/portugal/` | `/destinations/` |
| `/incentive-travel-spain/` | `/programmes/incentive-travel/` |
| `/meetings-congresses-spain/` | `/programmes/meetings-congresses/` |
| `/special-events-gala-dinners-spain/` | `/programmes/special-events-gala-dinners/` |
| `/team-building-spain/` | `/programmes/team-building/` |

### Pendientes comunes (pie de todas las páginas)

- [DATO A CONFIRMAR: dirección de la oficina de Barcelona]
- [DATO A CONFIRMAR: horario y zona horaria]
- [DATO A CONFIRMAR: logos y datos legales]
- [PENDIENTE: URLs de LinkedIn e Instagram]
- [DATO A CONFIRMAR: razón social y CIF; el registro mercantil indica Cutting-edge Events S.L.]

### Pendientes por página

#### `/`

- [DATO A CONFIRMAR: vídeo o imagen de portada]
- [DATO A CONFIRMAR: consejo local para Barcelona]
- [DATO A CONFIRMAR: consejo local para Madrid]
- [DATO A CONFIRMAR: consejo local para Bilbao]
- [DATO A CONFIRMAR: consejo local para Cataluña]
- [DATO A CONFIRMAR: consejo local para Sevilla]
- [DATO A CONFIRMAR: nombre de quien responde]
- [DATO A CONFIRMAR: plazo de respuesta]
- [DATO A CONFIRMAR: nº de eventos realizados]
- [DATO A CONFIRMAR: nº de idiomas del equipo]
- [DATO A CONFIRMAR: condiciones para agencias: tarifas netas o comisión]
- [DATO A CONFIRMAR: cobertura de la Costa Brava, Girona y Bages]
- [DATO A CONFIRMAR: comprobar cifra con la publicación oficial de ICCA]
- [DATO A CONFIRMAR: año exacto de la oficina de Barcelona]
- [DATO A CONFIRMAR: ¿los socios gestionan directamente cada proyecto?]
- [DATO A CONFIRMAR: confirmar nombres del equipo]
- [DATO A CONFIRMAR: confirmar que el software es propio]
- [DATO A CONFIRMAR: ¿se entrega presupuesto desglosado?]
- [DATO A CONFIRMAR: aprobación para nombrar el venue]
- [DATO A CONFIRMAR: plazo de primera propuesta]
- [DATO A CONFIRMAR: ¿se pueden compartir referencias de incentivo bajo petición?]
- [DATO A CONFIRMAR: nº de participantes]
- [DATO A CONFIRMAR: cita del cliente]
- [DATO A CONFIRMAR: caso de incentivo de 150 a 300 participantes, anonimizado si es necesario: destino, año, nº de participantes, programa]
- [DATO A CONFIRMAR]
- [DATO A CONFIRMAR: fotos y biografías actualizadas]
- [DATO A CONFIRMAR: crear el PDF con servicios, destinos, casos y contacto]
- [DATO A CONFIRMAR: tamaño mínimo y máximo de grupo]
- [DATO A CONFIRMAR: antelación mínima recomendada por tipo de programa]
- [DATO A CONFIRMAR: plazo de primera respuesta y de primera propuesta]
- [DATO A CONFIRMAR: modelo de honorarios, por ejemplo fee fijo, margen o mezcla, y qué se desglosa]
- [DATO A CONFIRMAR: lista de idiomas]
- [DATO A CONFIRMAR: rangos de presupuesto]
- [DATO A CONFIRMAR: destino del formulario, correo o CRM (P-26)]

#### `/404.html`

- [PENDIENTE: imagen de cabecera]

#### `/blog/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: texto de introducción de la página]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: título del artículo]
- [PENDIENTE: tiempo de lectura]

#### `/blog/category/destination-guides/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: título del artículo]
- [PENDIENTE: tiempo de lectura]

#### `/blog/category/industry-news/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: artículos del blog]

#### `/blog/category/our-projects/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: artículos del blog]

#### `/blog/category/visits-events/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: artículos del blog]

#### `/blog/example-article/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: título del artículo]
- [PENDIENTE: autor]
- [PENDIENTE: tiempo de lectura]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: cuerpo del artículo de ejemplo]
- [PENDIENTE: artículos del blog]

#### `/contact/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: texto de introducción de la página]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: dirección de la oficina]

#### `/cookies-policy/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: texto legal revisado por un profesional]
- [PENDIENTE: imagen de cabecera]

#### `/destinations/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: texto de introducción de la página]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: 150-160 caracteres]


#### `/destinations/italy/milan/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: por qué Milan para eventos corporativos]
- [PENDIENTE: tipos de evento en Milan]
- [PENDIENTE: venues y experiencias en Milan]
- [PENDIENTE: casos relacionados]
- [PENDIENTE: se muestran cuando haya casos publicados]
- [PENDIENTE: aeropuerto]
- [PENDIENTE: hoteles]
- [PENDIENTE: temporada]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/destinations/portugal/lisbon/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: por qué Lisbon para eventos corporativos]
- [PENDIENTE: tipos de evento en Lisbon]
- [PENDIENTE: venues y experiencias en Lisbon]
- [PENDIENTE: casos relacionados]
- [PENDIENTE: se muestran cuando haya casos publicados]
- [PENDIENTE: aeropuerto]
- [PENDIENTE: hoteles]
- [PENDIENTE: temporada]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/destinations/spain/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: por qué Spain para eventos corporativos]
- [PENDIENTE: 150-160 caracteres]
- [PENDIENTE: tipos de evento en Spain]
- [PENDIENTE: venues y experiencias en Spain]
- [PENDIENTE: casos relacionados]
- [PENDIENTE: se muestran cuando haya casos publicados]
- [PENDIENTE: aeropuerto]
- [PENDIENTE: hoteles]
- [PENDIENTE: temporada]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/destinations/spain/barcelona/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: por qué Barcelona para eventos corporativos]
- [PENDIENTE: tipos de evento en Barcelona]
- [PENDIENTE: venues y experiencias en Barcelona]
- [PENDIENTE: título del caso, sin nombre de cliente ni de evento]
- [PENDIENTE: tipo de grupo]
- [PENDIENTE: país]
- [PENDIENTE: aeropuerto]
- [PENDIENTE: hoteles]
- [PENDIENTE: temporada]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/destinations/spain/madrid/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: por qué Madrid para eventos corporativos]
- [PENDIENTE: tipos de evento en Madrid]
- [PENDIENTE: venues y experiencias en Madrid]
- [PENDIENTE: casos relacionados]
- [PENDIENTE: se muestran cuando haya casos publicados]
- [PENDIENTE: aeropuerto]
- [PENDIENTE: hoteles]
- [PENDIENTE: temporada]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/destinations/spain/mallorca/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: por qué Mallorca para eventos corporativos]
- [PENDIENTE: tipos de evento en Mallorca]
- [PENDIENTE: venues y experiencias en Mallorca]
- [PENDIENTE: casos relacionados]
- [PENDIENTE: se muestran cuando haya casos publicados]
- [PENDIENTE: aeropuerto]
- [PENDIENTE: hoteles]
- [PENDIENTE: temporada]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/destinations/spain/valencia/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: por qué Valencia para eventos corporativos]
- [PENDIENTE: tipos de evento en Valencia]
- [PENDIENTE: venues y experiencias en Valencia]
- [PENDIENTE: casos relacionados]
- [PENDIENTE: se muestran cuando haya casos publicados]
- [PENDIENTE: aeropuerto]
- [PENDIENTE: hoteles]
- [PENDIENTE: temporada]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/es/`

- [DATO A CONFIRMAR: vídeo o imagen de portada]
- [DATO A CONFIRMAR: consejo local para Barcelona]
- [DATO A CONFIRMAR: consejo local para Madrid]
- [DATO A CONFIRMAR: consejo local para Bilbao]
- [DATO A CONFIRMAR: consejo local para Cataluña]
- [DATO A CONFIRMAR: consejo local para Sevilla]
- [DATO A CONFIRMAR: nombre de quien responde]
- [DATO A CONFIRMAR: plazo de respuesta]
- [DATO A CONFIRMAR: nº de eventos realizados]
- [DATO A CONFIRMAR: nº de idiomas del equipo]
- [DATO A CONFIRMAR: condiciones para agencias: tarifas netas o comisión]
- [DATO A CONFIRMAR: cobertura de la Costa Brava, Girona y Bages]
- [DATO A CONFIRMAR: comprobar cifra con la publicación oficial de ICCA]
- [DATO A CONFIRMAR: año exacto de la oficina de Barcelona]
- [DATO A CONFIRMAR: ¿los socios gestionan directamente cada proyecto?]
- [DATO A CONFIRMAR: confirmar nombres del equipo]
- [DATO A CONFIRMAR: confirmar que el software es propio]
- [DATO A CONFIRMAR: ¿se entrega presupuesto desglosado?]
- [DATO A CONFIRMAR: aprobación para nombrar el venue]
- [DATO A CONFIRMAR: plazo de primera propuesta]
- [DATO A CONFIRMAR: ¿se pueden compartir referencias de incentivo bajo petición?]
- [DATO A CONFIRMAR: nº de participantes]
- [DATO A CONFIRMAR: cita del cliente]
- [DATO A CONFIRMAR: caso de incentivo de 150 a 300 participantes, anonimizado si es necesario: destino, año, nº de participantes, programa]
- [DATO A CONFIRMAR]
- [DATO A CONFIRMAR: fotos y biografías actualizadas]
- [DATO A CONFIRMAR: crear el PDF con servicios, destinos, casos y contacto]
- [DATO A CONFIRMAR: tamaño mínimo y máximo de grupo]
- [DATO A CONFIRMAR: antelación mínima recomendada por tipo de programa]
- [DATO A CONFIRMAR: plazo de primera respuesta y de primera propuesta]
- [DATO A CONFIRMAR: modelo de honorarios, por ejemplo fee fijo, margen o mezcla, y qué se desglosa]
- [DATO A CONFIRMAR: lista de idiomas]
- [DATO A CONFIRMAR: rangos de presupuesto]
- [DATO A CONFIRMAR: destino del formulario, correo o CRM (P-26)]
- [DATO A CONFIRMAR: perfiles con la marca CUTT/events actualizada]

#### `/for-agencies/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: imagen de cabecera]
- [DATO A CONFIRMAR: plazo de primera propuesta]

#### `/legal-notice/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: texto legal revisado por un profesional]
- [PENDIENTE: imagen de cabecera]

#### `/privacy-policy/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: texto legal revisado por un profesional]
- [PENDIENTE: imagen de cabecera]

#### `/programmes/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: texto de introducción de la página]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: 150-160 caracteres]

#### `/programmes/incentive-travel/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: primer párrafo de introducción]
- [PENDIENTE: segundo párrafo de introducción]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: qué incluye]
- [PENDIENTE: idea 1]
- [PENDIENTE: descripción de la idea]
- [PENDIENTE: idea 2]
- [PENDIENTE: idea 3]
- [PENDIENTE: destinos donde se ofrece este programa]
- [PENDIENTE: título del caso, sin nombre de cliente ni de evento]
- [PENDIENTE: tipo de grupo]
- [PENDIENTE: país]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/programmes/meetings-congresses/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: primer párrafo de introducción]
- [PENDIENTE: segundo párrafo de introducción]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: qué incluye]
- [PENDIENTE: idea 1]
- [PENDIENTE: descripción de la idea]
- [PENDIENTE: idea 2]
- [PENDIENTE: idea 3]
- [PENDIENTE: destinos donde se ofrece este programa]
- [PENDIENTE: casos relacionados]
- [PENDIENTE: se muestran cuando haya casos publicados]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/programmes/special-events-gala-dinners/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: primer párrafo de introducción]
- [PENDIENTE: segundo párrafo de introducción]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: qué incluye]
- [PENDIENTE: idea 1]
- [PENDIENTE: descripción de la idea]
- [PENDIENTE: idea 2]
- [PENDIENTE: idea 3]
- [PENDIENTE: destinos donde se ofrece este programa]
- [PENDIENTE: casos relacionados]
- [PENDIENTE: se muestran cuando haya casos publicados]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/programmes/team-building/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: primer párrafo de introducción]
- [PENDIENTE: segundo párrafo de introducción]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: qué incluye]
- [PENDIENTE: idea 1]
- [PENDIENTE: descripción de la idea]
- [PENDIENTE: idea 2]
- [PENDIENTE: idea 3]
- [PENDIENTE: destinos donde se ofrece este programa]
- [PENDIENTE: casos relacionados]
- [PENDIENTE: se muestran cuando haya casos publicados]
- [PENDIENTE: pregunta 1]
- [PENDIENTE: respuesta 1]
- [PENDIENTE: pregunta 2]
- [PENDIENTE: respuesta 2]
- [PENDIENTE: pregunta 3]
- [PENDIENTE: respuesta 3]
- [PENDIENTE: pregunta 4]
- [PENDIENTE: respuesta 4]

#### `/request-a-proposal/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: texto de introducción de la página]
- [PENDIENTE: imagen de cabecera]

#### `/request-a-proposal/thank-you/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: mensaje de confirmación tras enviar el formulario]
- [PENDIENTE: imagen de cabecera]

#### `/team/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: introducción al equipo]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: foto]
- [PENDIENTE: nombre]
- [PENDIENTE: cargo]

#### `/work/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: texto de introducción de la página]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: título del caso, sin nombre de cliente ni de evento]
- [PENDIENTE: tipo de grupo]
- [PENDIENTE: país]
- [PENDIENTE: tamaño redondeado]

#### `/work/example-case/`

- [PENDIENTE: meta description, 150-160 caracteres]
- [PENDIENTE: título del caso, sin nombre de cliente ni de evento]
- [PENDIENTE: texto del caso, sin nombres de clientes, eventos ni fechas exactas]
- [PENDIENTE: imagen de cabecera]
- [PENDIENTE: tipo de grupo]
- [PENDIENTE: país]
- [PENDIENTE: tamaño redondeado]
- [PENDIENTE: reto]
- [PENDIENTE: solución]
- [PENDIENTE: resultado]
- [PENDIENTE: galería de fotos del caso]


## Versión en español (`/es/`)

- **Plantillas:** las mismas del inglés. Las rutas `src/pages/es/**` solo importan la plantilla inglesa; el idioma sale de la URL (`langOf(Astro.url)`).
- **Textos de plantilla:** `tr(lang)` con el inglés como clave; el diccionario español está en `src/i18n/es/*.ts` (unidos en `src/i18n/ui-es.ts`). Un texto sin traducción **rompe el build**, así que no puede colarse inglés en `/es/`.
- **Contenido:** la versión española de una entrada vive en una subcarpeta `es/` de su colección (`src/content/<colección>/es/`) con los mismos campos; los helpers de `src/lib/content.ts` reciben el idioma.
- **Rutas:** `src/lib/routes.mjs` (SEGMENTS y EN_WITH_ES) traduce las rutas y decide qué páginas tienen gemela. Una página sin gemela no tiene `hreflang` y su selector lleva a la home del otro idioma.
- **Equipo, QUOTE/buddy, casos, fotos:** `teamEs`, `quoteBuddyEs`, `casesEs`, `photoText` y los datos `*Es` están junto a los ingleses en `src/data/`.
- **Formularios:** el campo oculto `lang` viaja a `public/api/send-form.php`, que anota en el email el idioma de la página; los valores de los desplegables siguen en inglés (los valida el servidor).
- **Sitemap:** `astro.config.mjs` añade las alternativas de idioma con `serialize`, solo cuando las dos versiones están publicadas.
- **Blog:** solo existe el índice `/es/blog/`; los artículos siguen en inglés.
- **Legales:** traducidos, `noindex` y pendientes de revisión legal.
