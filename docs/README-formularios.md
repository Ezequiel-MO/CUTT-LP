# Formularios de /request-a-proposal/ y /contact/

Los dos formularios envían un email a **hola@cutt.events** y **minerva@cutt.events** mediante un script PHP propio
(`public/api/send-form.php`, que el build copia a `dist/api/`). Sin servicios de terceros, sin reCAPTCHA, sin cookies nuevas.

## Cómo subirlo a IONOS

1. `npm run build` y subir **todo el contenido de `dist/`** a la carpeta pública del alojamiento (la que sirve el dominio).
   Con él sube `dist/api/` (`send-form.php` y `.htaccess`; la plantilla de configuración ya no viaja en el build: está en `docs/api-config.example.php`).
2. *(Opcional)* En el servidor, copiar `docs/api-config.example.php` como `api/config.php` (subirlo a mano) y cambiar lo que haga falta
   (destinatarios, remitente…). Sin `config.php` el script usa los valores por defecto de la cabecera de `send-form.php`
   (los mismos destinatarios y `no-reply@cutt.events`). `config.php` **no** está en el repositorio (`.gitignore`): vive solo en el servidor.
   Atención: si se vuelve a subir `dist/` entero no pisa `config.php`, porque no existe en `dist/`.
3. Comprobar que existe el buzón o alias remitente `no-reply@cutt.events` (o cambiar `from_email`) y que el dominio tiene SPF.
4. Carpeta de datos (límite por IP, log de errores): el script busca una carpeta `cutt-forms-data/` **junto a** la carpeta
   pública (fuera de la web). Si IONOS no deja escribir ahí, usa `api/_data/`, cerrada con `.htaccess`. También se puede fijar
   a mano con `data_dir` en `config.php`.
5. Si `mail()` falla en IONOS (el log lo dirá en `form-errors.log`), probar `'envelope_sender' => 'no-reply@cutt.events'` en `config.php`.

Requisitos: PHP 7.4 o superior, con `mbstring` (lo habitual en IONOS) y la función `mail()` activa.

## Cómo probarlo

- **En local (`npm run dev`)**: PHP no corre. Un simulador (`scripts/dev-form-simulator.mjs`) contesta en la misma URL, valida igual
  y escribe los datos en la consola del servidor (`astro dev logs`). No envía emails y no existe en el build.
  Para ver el mensaje de error, escribir `[simulate-error]` en el mensaje.
- **En IONOS, después de subir** (con `https://cutt.events/...` o el dominio de pruebas):
  1. Rellenar y enviar `/contact/`: debe verse el mensaje de agradecimiento y llegar un email a hola@ y a minerva@
     con asunto `[CUTT/events] Website enquiry: <nombre>`; responder desde el correo debe escribir a la persona (Reply-To).
  2. Lo mismo con `/request-a-proposal/` (asunto `[CUTT/events] Proposal request: empresa · programa · tamaño`).
  3. Revisar que el email no cae en spam y que lleva todos los campos, la página de origen, fecha/hora y el consentimiento.
  4. Enviar 6 veces seguidas: el 6.º debe dar el mensaje de error (límite de 5 por hora y por IP).
  5. `https://cutt.events/api/config.example.php` y `.../api/config.php` deben dar error 403/404 (nunca mostrar nada).
  6. Con `curl`, un POST sin `form_ts`/`form_sent` o con `website` relleno responde `{"ok":true}` pero **no envía** (es lo esperado).

## Reglas del script (resumen)

- Campo oculto `form_type` = `proposal` | `contact`. Límites: nombre 100, empresa 120, mensaje 5000, resto 200. Consentimiento obligatorio.
- Se rechazan saltos de línea en cualquier campo de una línea (anti inyección de cabeceras).
- Anti-spam: honeypot `website` (relleno = respuesta OK sin enviar), tiempo mínimo de 3 s entre `form_ts` (carga) y `form_sent` (envío),
  y 5 envíos por hora por IP (la IP se guarda solo como hash HMAC).
- La página espera por su cuenta esos 3 s antes de enviar, para no perder a quien rellene muy deprisa (autocompletado).
- Respuestas JSON: `{"ok":true}` (200) o `{"ok":false,"error":"..."}` (400 datos no válidos, 405, 429 demasiados envíos, 500 fallo del envío).
- El texto de consentimiento que se incluye en el email está en `CONSENT_TEXT` (`send-form.php`): si cambia la frase de la casilla, cambiarla también ahí.
