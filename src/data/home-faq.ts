// FAQ of the home: shown as an accordion and as FAQPage JSON-LD (the same list, so they never differ).
// Questions 6 and beyond are to be added here when their answers are written.
import type { Lang } from '../i18n/types';

export const homeFaq: { q: string; a: string }[] = [
  { q: 'What is a DMC?', a: 'A destination management company (DMC) is a local company that designs and runs events and trips in its own region: venues, transport, activities, suppliers and on-site team. CUTT/events is a boutique DMC based in Barcelona.' },
  { q: 'What does CUTT/events do?', a: 'Since 2008 we design and run incentive trips, meetings and congresses, team building and special events in Spain and Europe.' },
  { q: 'Where do you operate?', a: 'In Barcelona, Madrid, Valencia, Málaga, Mallorca, Sevilla, Bilbao, Alicante, Lisbon and Milan, and elsewhere in Europe on request.' },
  { q: 'Do you work with agencies and planners?', a: 'Yes. Many of our projects are run on behalf of agencies and planners, and we are happy to work discreetly in the background.' },
  { q: 'How quickly will you reply?', a: 'We acknowledge every enquiry within 24 hours, often sooner, by email or WhatsApp. When we acknowledge it we tell you when to expect the full proposal, which depends on the programme.' },
];

export const homeFaqEs: { q: string; a: string }[] = [
  { q: '¿Qué es una DMC?', a: 'Una DMC (agencia receptiva, o destination management company) es una empresa local que diseña y ejecuta eventos y viajes en su propia región: recintos, transporte, actividades, proveedores y equipo en destino. CUTT/events es una DMC boutique con sede en Barcelona.' },
  { q: '¿A qué se dedica CUTT/events?', a: 'Desde 2008 diseñamos y ejecutamos viajes de incentivo, reuniones y congresos, team building y eventos especiales en España y Europa.' },
  { q: '¿Dónde operáis?', a: 'En Barcelona, Madrid, Valencia, Málaga, Mallorca, Sevilla, Bilbao, Alicante, Lisboa y Milán, y en otros destinos de Europa bajo petición.' },
  { q: '¿Trabajáis con agencias y planificadores?', a: 'Sí. Muchos de nuestros proyectos los llevamos a cabo por cuenta de agencias y planificadores, y trabajamos encantados de forma discreta, en segundo plano.' },
  { q: '¿Con qué rapidez respondéis?', a: 'Confirmamos la recepción de cada consulta en menos de 24 horas, a menudo antes, por correo electrónico o WhatsApp. Al hacerlo te indicamos cuándo recibirás la propuesta completa, que depende del programa.' },
];

export const homeFaqFor = (lang: Lang) => (lang === 'es' ? homeFaqEs : homeFaq);
