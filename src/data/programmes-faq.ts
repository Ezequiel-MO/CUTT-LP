// FAQ of /programmes/: shown as the accordion of the page and as FAQPage JSON-LD (the same list, so they never differ).
// `link` makes the end of an answer a link (the plain text, and so the JSON-LD, stays the same).
import type { Lang } from '../i18n/types';
export const programmesFaq: { q: string; a: string; link?: { text: string; href: string } }[] = [
  {
    q: 'Which programme is right for my event?',
    a: 'It depends on your goal. Incentive travel rewards and motivates people; meetings and congresses share knowledge and take decisions; team building strengthens how a team works together; special events and gala dinners celebrate, launch or close a programme. Most events combine several, and we help you find the right mix.',
  },
  {
    q: 'Can you combine several formats in one programme?',
    a: 'Yes, and most of our programmes do. A congress can include a team building afternoon, and an incentive often ends with a gala dinner. We design and run everything as one programme, with one team.',
  },
  {
    q: 'What group sizes do you work with?',
    a: 'We design programmes for groups of 20 to 650 guests, from small executive incentives to large congresses and gala dinners.',
  },
  {
    q: 'Where do you run your programmes?',
    a: 'Spain is our home, from Barcelona, Madrid, Valencia and Mallorca to Málaga, Sevilla, Bilbao and Alicante, and we also work in Lisbon, Milan and many other destinations across Europe.',
  },
  {
    q: 'How far in advance should we contact you?',
    a: 'As early as possible. Large groups, peak seasons and dates that coincide with trade fairs or local festivals need more time to secure the best venues and hotels. Even with a short lead time, send us your brief and we will tell you what is possible.',
  },
  {
    q: 'Do you work with event agencies?',
    a: 'Yes. We work with agencies as their local partner in Spain and Europe, under their brand when needed. See our page for agencies.',
    link: { text: 'See our page for agencies.', href: '/for-agencies/' },
  },
];

export const programmesFaqEs: typeof programmesFaq = [
  {
    q: '¿Qué programa es el adecuado para mi evento?',
    a: 'Depende de tu objetivo. El viaje de incentivo recompensa y motiva a las personas; las reuniones y congresos comparten conocimiento y toman decisiones; el team building refuerza cómo trabaja un equipo; los eventos especiales y las cenas de gala celebran, lanzan o cierran un programa. La mayoría de los eventos combinan varios y te ayudamos a encontrar la mezcla adecuada.',
  },
  {
    q: '¿Podéis combinar varios formatos en un mismo programa?',
    a: 'Sí, y la mayoría de nuestros programas lo hacen. Un congreso puede incluir una tarde de team building y un incentivo suele terminar con una cena de gala. Diseñamos y ejecutamos todo como un único programa, con un único equipo.',
  },
  {
    q: '¿Con qué tamaños de grupo trabajáis?',
    a: 'Diseñamos programas para grupos de 20 a 650 invitados, desde pequeños incentivos ejecutivos hasta grandes congresos y cenas de gala.',
  },
  {
    q: '¿Dónde realizáis vuestros programas?',
    a: 'España es nuestra casa, desde Barcelona, Madrid, Valencia y Mallorca hasta Málaga, Sevilla, Bilbao y Alicante, y también trabajamos en Lisboa, Milán y muchos otros destinos de Europa.',
  },
  {
    q: '¿Con cuánta antelación debemos contactaros?',
    a: 'Cuanto antes. Los grupos grandes, las temporadas altas y las fechas que coinciden con ferias o fiestas locales necesitan más tiempo para asegurar los mejores recintos y hoteles. Aunque el plazo sea corto, envíanos tu brief y te diremos qué es posible.',
  },
  {
    q: '¿Trabajáis con agencias de eventos?',
    a: 'Sí. Trabajamos con agencias como su socio local en España y Europa, bajo su marca cuando hace falta. Consulta nuestra página para agencias.',
    link: { text: 'Consulta nuestra página para agencias.', href: '/es/para-agencias/' },
  },
];
export const programmesFaqFor = (lang: Lang) => (lang === 'es' ? programmesFaqEs : programmesFaq);
