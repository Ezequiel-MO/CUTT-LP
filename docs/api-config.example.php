<?php
/**
 * Configuración de send-form.php.
 *
 * Copia este archivo como config.php (en la misma carpeta api/ del servidor) y ajústalo.
 * config.php NO se sube al repositorio (está en .gitignore). Aquí no hay contraseñas: solo direcciones.
 * Lo que no pongas en config.php toma el valor por defecto que figura al principio de send-form.php.
 */
return [
    // Quién recibe los mensajes de los dos formularios.
    'recipients' => ['hola@cutt.events', 'minerva@cutt.events'],

    // Remitente. Debe ser del mismo dominio que el alojamiento para que el correo pase SPF.
    'from_email' => 'no-reply@cutt.events',
    'from_name'  => 'CUTT/events website',

    // Solo si IONOS rechaza el envío: dirección para el parámetro -f de mail() (normalmente la misma que from_email).
    'envelope_sender' => '',

    // Carpeta para el límite de frecuencia y el log de errores. Vacío = se busca sola una carpeta fuera de la web
    // (junto a la carpeta pública) y, si no se puede escribir, api/_data/ cerrada con .htaccess.
    'data_dir' => '',

    // Máximo de envíos por IP y ventana de tiempo (segundos).
    'rate_limit'  => 5,
    'rate_window' => 3600,

    // Segundos mínimos entre cargar el formulario y enviarlo (por debajo se descarta en silencio).
    'min_seconds' => 3,

    'timezone' => 'Europe/Madrid',
    'site_url' => 'https://cutt.events',
];
