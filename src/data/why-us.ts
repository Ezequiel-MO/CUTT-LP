// "Why CUTT/events": the six reasons shown on the programme pages. Data only; the layout is components/page/WhyUs.astro.
// `icon` names one of the simple icons drawn in WhyUs.astro.
export type WhyUsIcon = 'local' | 'software' | 'app' | 'team' | 'planb' | 'suppliers';

export interface WhyUsItem {
  icon: WhyUsIcon;
  title: string;
  body: string;
}

export const whyUs: WhyUsItem[] = [
  {
    icon: 'local',
    title: 'Deep local experience.',
    body: 'We know our destinations inside out: the venues, the people and the details that make a programme feel local, not generic.',
  },
  {
    icon: 'software',
    title: 'Our own software, built for events.',
    body: 'We created our own tools to design experiences and keep every detail under control at every moment, from quotation to operation.',
  },
  {
    icon: 'app',
    title: 'An app for site inspections.',
    body: 'Our team takes notes and shares photos on the spot during venue visits, so what we see is what we plan.',
  },
  {
    icon: 'team',
    title: 'A dedicated team, 24/7.',
    body: 'The same people look after your programme from the first call to the last transfer, and they are available around the clock during the operation.',
  },
  {
    icon: 'planb',
    title: 'A Plan B, always.',
    body: 'Weather, delays, last-minute changes: every key moment has an alternative already thought through.',
  },
  {
    icon: 'suppliers',
    title: 'Suppliers we trust.',
    body: 'Venues, caterers, guides and transport we know and have worked with, so you get reliability, not surprises.',
  },
];

export const whyUsEs: WhyUsItem[] = [
  { icon: 'local', title: 'Experiencia local profunda.', body: 'Conocemos nuestros destinos de arriba abajo: los recintos, las personas y los detalles que hacen que un programa se sienta local, no genérico.' },
  { icon: 'software', title: 'Nuestro propio software, creado para eventos.', body: 'Creamos nuestras propias herramientas para diseñar experiencias y mantener cada detalle bajo control en todo momento, desde el presupuesto hasta la operación.' },
  { icon: 'app', title: 'Una app para las inspecciones de recintos.', body: 'Nuestro equipo toma notas y comparte fotos al momento durante las visitas a los recintos, de modo que lo que vemos es lo que planificamos.' },
  { icon: 'team', title: 'Un equipo dedicado, 24/7.', body: 'Las mismas personas se ocupan de tu programa desde la primera llamada hasta el último traslado, y están disponibles las 24 horas durante la operación.' },
  { icon: 'planb', title: 'Un plan B, siempre.', body: 'Clima, retrasos, cambios de última hora: cada momento clave tiene una alternativa ya pensada.' },
  { icon: 'suppliers', title: 'Proveedores de confianza.', body: 'Recintos, caterings, guías y transporte que conocemos y con los que hemos trabajado, para que tengas fiabilidad, no sorpresas.' },
];
export const whyUsFor = (lang: 'en' | 'es') => (lang === 'es' ? whyUsEs : whyUs);
