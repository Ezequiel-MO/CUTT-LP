// Contact details and languages shared by every page.
import type { Lang } from '../i18n/types';

export const contact = {
  phone: '+34 647 80 11 60',
  phoneHref: 'tel:+34647801160',
  email: 'hola@cutt.events',
  // Replace with the number, and link it to https://wa.me/<number>, once confirmed (P-06).
  whatsapp: '[DATO A CONFIRMAR: nº WhatsApp Business]',
};

export const locales = [
  { code: 'en', label: 'EN', name: 'English', href: '/', ogLocale: 'en_GB' },
  { code: 'es', label: 'ES', name: 'Español', href: '/es/', ogLocale: 'es_ES' },
] as const satisfies ReadonlyArray<{ code: Lang; label: string; name: string; href: string; ogLocale: string }>;
