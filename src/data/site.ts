// Contact details and languages shared by every page.

export const contact = {
  phone: '+34 647 80 11 60',
  phoneHref: 'tel:+34647801160',
  email: 'hola@cutt.events',
  // Replace with the number, and link it to https://wa.me/<number>, once confirmed (P-06).
  whatsapp: '[DATO A CONFIRMAR: nº WhatsApp Business]',
};

export const locales = [
  { code: 'en', label: 'EN', href: '/', ogLocale: 'en_GB' },
  { code: 'es', label: 'ES', href: '/es/', ogLocale: 'es_ES' },
] as const;
