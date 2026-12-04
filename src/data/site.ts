// Contact details and languages shared by every page.
import type { Lang } from '../i18n/types';

export const contact = {
  phone: '+34 647 80 11 60',
  phoneHref: 'tel:+34647801160',
  email: 'hola@cutt.events',
  // One number for calls and WhatsApp (Montse's). The WhatsApp link opens wa.me with the opening text below; the number itself is not
  // repeated next to WhatsApp buttons.
  whatsappHref: 'https://wa.me/34647801160?text=Hello%20CUTT%2Fevents%2C%20I%27d%20like%20to%20ask%20about%20an%20event',
  // Same chat, opening line in Spanish (pages under /es/).
  whatsappHrefEs: `https://wa.me/34647801160?text=${encodeURIComponent('Hola CUTT/events, me gustaría hacer una consulta sobre un evento')}`,
};

// The WhatsApp link in the language of the page.
export const whatsappFor = (lang: 'en' | 'es') => (lang === 'es' ? contact.whatsappHrefEs : contact.whatsappHref);

// Social profiles shown in the footer "Follow us" block (open in a new tab). Only confirmed URLs.
// Facebook is left out until Minerva confirms which page is the right one (the old site pointed to two different pages).
export const social = [
  { label: 'CUTT/events en Instagram', icon: 'instagram', href: 'https://www.instagram.com/cuttevents/' },
  { label: 'CUTT/events en LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/cutt-events-spain' },
] as const;

// Where /request-a-proposal/ and /contact/ POST their data: the PHP script of the hosting (public/api/send-form.php, copied to dist/api/).
// It emails hola@cutt.events and minerva@cutt.events. In `astro dev` PHP does not run: scripts/dev-form-simulator.mjs answers at this URL instead.
export const formEndpoint = '/api/send-form.php';

// The office (registered address, as in the legal notice and the privacy policy). Used by /contact/, the Organization data and the map link.
export const address = {
  streetAddress: 'Camí de Can Camps, 17, Vallsolana Garden Business Park',
  postalCode: '08174',
  addressLocality: 'Sant Cugat del Vallès',
  addressRegion: 'Barcelona',
  addressCountry: 'ES',
} as const;
// "Open in Google Maps": a plain link to the address (no embedded map: no weight and no cookie consent needed).
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Camí de Can Camps, 17, Vallsolana Garden Business Park, 08174 Sant Cugat del Vallès, Barcelona, Spain')}`;

export const locales = [
  { code: 'en', label: 'EN', name: 'English', href: '/', hreflang: 'en-GB', ogLocale: 'en_GB' },
  { code: 'es', label: 'ES', name: 'Español', href: '/es/', hreflang: 'es-ES', ogLocale: 'es_ES' },
] as const satisfies ReadonlyArray<{ code: Lang; label: string; name: string; href: string; hreflang: string; ogLocale: string }>;
