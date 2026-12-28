// Texts of /quote-buddy/our-view/ (title, meta description and H1 are in src/content/pages/quote-buddy/our-view.md and its es/ twin).
// Each step may carry an image: when a file is added to public/qb/, fill `image` and it shows under that step (nothing is drawn while it is empty).
export interface ViewStep {
  title: string;
  text: string;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
}

export const qbView = {
  heroEyebrow: 'QUOTE/BUDDY · OUR VIEW',
  crumb: 'Our view',
  // The page is under construction: these are the only texts it shows (the rest of this file is the earlier draft, kept for when the page comes back).
  subtitle: 'This page is under construction. Soon we will show how our team uses QUOTE/buddy to design, quote and run every project.',
  actions: { client: 'See the client view', request: 'Request a proposal' },
  intro: 'The proposal you receive is the result of a lot of work in the QUOTE/buddy back office. This is how our team goes from a first brief to a finished programme, a budget and, in the end, your invoice.',
  steps: [
    { title: 'Open the project', text: 'Every project starts with the client, the dates, the number of guests and a person in charge at CUTT.' },
    { title: 'Build the programme day by day', text: 'We design the programme by day and time slot, with venues, activities and transfers, and offer alternatives for each moment.' },
    { title: 'Choose from our supplier database', text: 'We work from our own database of hotels, restaurants, activities, transfers and guides, with descriptions, photos and locations.' },
    { title: 'Prepare the budget', text: 'We build an itemised budget with its taxes, and keep versions of the planning, so every change is under control.' },
    { title: 'Share it in your portal', text: 'The proposal reaches you in your private portal, where you compare options and build your own budget.' },
    { title: 'Confirm, collect and invoice', text: 'Once the programme is approved, payment schedules, proformas and invoices are generated from the same quote.' },
    { title: 'Run it on site', text: 'The quote you approved is the same one our team runs on site and invoices from, so nothing gets lost between sales and operations.' },
  ] as ViewStep[],
  closing: {
    title: 'One system for the whole team',
    text: 'The whole team works on the same project at the same time, and every change is visible straight away.',
    client: 'See the client view',
    back: 'Back to QUOTE/buddy',
  },
  cta: { title: 'Want proposals like this for your own agency?', talk: 'Talk to us', agencies: 'See how we work with agencies' },
};

export const qbViewEs: typeof qbView = {
  heroEyebrow: 'QUOTE/BUDDY · NUESTRA VISTA',
  crumb: 'Nuestra vista',
  subtitle: 'Esta página está en construcción. Pronto mostraremos cómo usa nuestro equipo QUOTE/buddy para diseñar, presupuestar y gestionar cada proyecto.',
  actions: { client: 'Ver la vista de cliente', request: 'Solicitar propuesta' },
  intro: 'La propuesta que recibes es el resultado de mucho trabajo en el back office de QUOTE/buddy. Así pasa nuestro equipo de un primer brief a un programa terminado, un presupuesto y, al final, tu factura.',
  steps: [
    { title: 'Abrimos el proyecto', text: 'Todo proyecto empieza con el cliente, las fechas, el número de invitados y una persona responsable en CUTT.' },
    { title: 'Construimos el programa día a día', text: 'Diseñamos el programa por día y franja horaria, con recintos, actividades y traslados, y ofrecemos alternativas para cada momento.' },
    { title: 'Elegimos de nuestra base de proveedores', text: 'Trabajamos con nuestra propia base de datos de hoteles, restaurantes, actividades, traslados y guías, con descripciones, fotos y ubicaciones.' },
    { title: 'Preparamos el presupuesto', text: 'Elaboramos un presupuesto desglosado con sus impuestos y guardamos versiones de la planificación, para tener cada cambio bajo control.' },
    { title: 'Lo compartimos en tu portal', text: 'La propuesta te llega a tu portal privado, donde comparas opciones y construyes tu propio presupuesto.' },
    { title: 'Confirmamos, cobramos y facturamos', text: 'Una vez aprobado el programa, los calendarios de pago, las proformas y las facturas se generan a partir del mismo presupuesto.' },
    { title: 'Lo ejecutamos en destino', text: 'El presupuesto que aprobaste es el mismo con el que trabaja nuestro equipo en destino y desde el que facturamos, así que nada se pierde entre ventas y operaciones.' },
  ],
  closing: {
    title: 'Un único sistema para todo el equipo',
    text: 'Todo el equipo trabaja a la vez en el mismo proyecto y cada cambio se ve al instante.',
    client: 'Descubre la vista de cliente',
    back: 'Volver a QUOTE/buddy',
  },
  cta: { title: '¿Quieres propuestas como esta para tu propia agencia?', talk: 'Habla con nosotros', agencies: 'Descubre cómo trabajamos con agencias' },
};

export const qbViewFor = (lang: 'en' | 'es') => (lang === 'es' ? qbViewEs : qbView);
