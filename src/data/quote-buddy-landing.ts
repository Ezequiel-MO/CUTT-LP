// Short texts of the redesigned /quote-buddy/ (the page's title, description, H1, hero sentence and FAQ are in src/content/pages/quote-buddy.md and its es/ twin;
// the long texts of the previous page stay in quote-buddy.ts and now sit in the "Read more" fold). Everything here is cut from texts that were already on
// /quote-buddy/ or /quote-buddy/client-view/: nothing new is claimed.
export interface Landing {
  stats: { icon: 'logo' | 'language' | 'margin' | 'format'; label: string }[];
  ways: {
    title: string;
    ourView: { title: string; bullets: string[]; button: string };
    clients: { title: string; bullets: string[] };
  };
  flow: { icons: ('brief' | 'programme' | 'quote' | 'check')[]; bodies: string[] };
  showcase: { title: string; tabsLabel: string; tabs: { label: string; caption: string; step: 2 | 5 | 10 | 13 }[] };
  features: { title: string; items: { icon: 'list' | 'language' | 'source' | 'payments'; title: string; line: string }[] };
}

export const landing: Landing = {
  stats: [
    { icon: 'logo', label: 'Your logo' },
    { icon: 'language', label: 'Your language' },
    { icon: 'margin', label: 'Your margin' },
    { icon: 'format', label: 'Your format' },
  ],
  ways: {
    title: 'Two ways to use it',
    ourView: { title: 'Our view', bullets: ['Programme and suppliers', 'Itemised quote and payments', 'Invoicing from the same quote'], button: 'How we use it' },
    clients: { title: 'Clients', bullets: ['Compare the options', 'Build your own budget', 'Talk to your project manager'] },
  },
  flow: {
    icons: ['brief', 'programme', 'quote', 'check'],
    bodies: [
      'You tell us dates, group size, city and goal.',
      'We design the programme and consult our suppliers.',
      'We prepare an itemised quote in the format you need.',
      'The same quote drives payments, delivery and invoicing.',
    ],
  },
  showcase: {
    title: 'What your client sees',
    tabsLabel: 'Screens of the client portal',
    tabs: [
      { label: 'Overview', caption: 'Your whole programme on one page.', step: 2 },
      { label: 'Proposal detail', caption: 'Photos, description and map for each option.', step: 5 },
      { label: 'Budget', caption: 'Tick services and the total updates.', step: 10 },
      { label: 'Ask us', caption: 'Ask your project manager in the chat or by email.', step: 13 },
    ],
  },
  features: {
    title: 'Why it matters',
    items: [
      { icon: 'list', title: 'Itemised quotes', line: 'Every service is listed and priced.' },
      { icon: 'language', title: 'Language, logo, margin', line: 'A quote for your end client, with your logo and margin.' },
      { icon: 'source', title: 'One source of truth', line: 'The quote you approve is the one we run and invoice.' },
      { icon: 'payments', title: 'Clear payments', line: 'Payment schedules and invoices come from the same quote.' },
    ],
  },
};

export const landingEs: Landing = {
  stats: [
    { icon: 'logo', label: 'Tu logo' },
    { icon: 'language', label: 'Tu idioma' },
    { icon: 'margin', label: 'Tu margen' },
    { icon: 'format', label: 'Tu formato' },
  ],
  ways: {
    title: 'Dos formas de usarlo',
    ourView: { title: 'Nuestra vista', bullets: ['Programa y proveedores', 'Presupuesto desglosado y pagos', 'Facturación desde el mismo presupuesto'], button: 'Cómo lo usamos' },
    clients: { title: 'Clientes', bullets: ['Compara las opciones', 'Construye tu presupuesto', 'Habla con tu project manager'] },
  },
  flow: {
    icons: ['brief', 'programme', 'quote', 'check'],
    bodies: [
      'Nos cuentas fechas, tamaño del grupo, ciudad y objetivo.',
      'Diseñamos el programa y consultamos a nuestros proveedores.',
      'Preparamos un presupuesto desglosado en el formato que necesites.',
      'El mismo presupuesto guía pagos, ejecución y facturación.',
    ],
  },
  showcase: {
    title: 'Lo que ve tu cliente',
    tabsLabel: 'Pantallas del portal de cliente',
    tabs: [
      { label: 'Vista general', caption: 'Todo tu programa en una sola página.', step: 2 },
      { label: 'Detalle', caption: 'Fotos, descripción y mapa de cada opción.', step: 5 },
      { label: 'Presupuesto', caption: 'Marca servicios y el total se actualiza.', step: 10 },
      { label: 'Pregúntanos', caption: 'Pregunta a tu project manager en el chat o por correo.', step: 13 },
    ],
  },
  features: {
    title: 'Por qué importa',
    items: [
      { icon: 'list', title: 'Presupuestos desglosados', line: 'Cada servicio, detallado y con su precio.' },
      { icon: 'language', title: 'Idioma, logo y margen', line: 'Presupuesto para tu cliente final, con tu logo y tu margen.' },
      { icon: 'source', title: 'Una única fuente de verdad', line: 'El presupuesto que apruebas es el que usamos y facturamos.' },
      { icon: 'payments', title: 'Pagos claros', line: 'Calendarios de pago y facturas salen del mismo presupuesto.' },
    ],
  },
};

export const landingFor = (lang: 'en' | 'es') => (lang === 'es' ? landingEs : landing);
