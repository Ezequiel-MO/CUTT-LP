# Lanzamiento: el interruptor LAUNCH

## Cómo se lanza
1. Revisar `public/.htaccess` (las líneas marcadas `# REVISAR`) y `npm run test:htaccess` (simula las reglas: sin bucles, sin cadenas, sin destinos que no existan).
2. `npm run build:launch`. Compila con `LAUNCH=true` y ejecuta `check:dist` en modo estricto: si algo falla, el comando termina con error y **no se sube `dist/`**.
   Para probarlo sin tocar `dist/`: `node scripts/launch.mjs --out dist-launch` (y borrar la carpeta después).
3. Subir `dist/` a IONOS.

`LAUNCH=true` hace, a la vez y desde un solo sitio:
- quita el `noindex` de las páginas publicadas (las que siguen en `status: "draft"` conservan su `noindex`);
- quita la cabecera `X-Robots-Tag` (`dist/_headers` y `dist/.htaccess`);
- `robots.txt` pasa a `Allow: /` con grupos explícitos para GPTBot, ClaudeBot y PerplexityBot, y apunta al sitemap;
- escribe el sitemap con hreflang en-GB / es-ES / x-default, solo con las páginas publicadas.

Sin `LAUNCH`, `npm run build` es siempre un borrador privado (noindex en todo, robots `Disallow: /`, sin sitemap).

## Qué páginas salen y cuáles no
Una página sale cuando su archivo en `src/content/` tiene `status: "published"`. Para publicar o retirar una, se cambia esa línea.
Se quedan en `draft` (a 2026-12-03): `/es/blog/`, las 6 páginas de QUOTE/buddy (EN y ES), Request a proposal (EN y ES, por el dato pendiente del plazo de la primera propuesta),
las páginas de gracias, las tres páginas legales en español (la traducción dice que necesita revisión legal antes de publicarse) y la categoría de blog sin artículos (`visits-events`).

## Panel de salidas de la home
Ver `docs/portada.md` (ajustes `MAX_ACTIVE`, `HALF`, `START_GAP`).
