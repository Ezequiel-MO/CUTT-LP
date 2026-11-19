// Contact details and languages shared by every page.
import type { Lang } from '../i18n/types';

export const contact = {
  phone: '+34 647 80 11 60',
  phoneHref: 'tel:+34647801160',
  email: 'hola@cutt.events',
  // Replace with the number, and link it to https://wa.me/<number>, once confirmed (P-06).
  whatsapp: '[DATO A CONFIRMAR: nº WhatsApp Business]',
  // Confirmed number, used by the footer.
  whatsappNumber: '+34 607 924 994',
  whatsappHref: 'https://wa.me/34607924994?text=Hello%20CUTT%2Fevents%2C%20I%27d%20like%20to%20ask%20about%20an%20event',
};

// Social profiles shown in the footer (open in a new tab).
export const social = [
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/cutt-events-spain' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/cuttevents/' },
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/EsCUTTevents' },
] as const;

// Where /request-a-proposal/ sends the form (POST, multipart). Set it with the FORM_ENDPOINT environment variable (see
// .env.example) when the service is chosen; the data must reach hola@cutt.events. Empty: the form then tells the visitor
// it is not connected yet and nothing is sent. [PENDIENTE: elegir el servicio de envío]
export const formEndpoint: string = import.meta.env.FORM_ENDPOINT ?? '';

export const locales = [
  { code: 'en', label: 'EN', name: 'English', href: '/', ogLocale: 'en_GB' },
  { code: 'es', label: 'ES', name: 'Español', href: '/es/', ogLocale: 'es_ES' },
] as const satisfies ReadonlyArray<{ code: Lang; label: string; name: string; href: string; ogLocale: string }>;
