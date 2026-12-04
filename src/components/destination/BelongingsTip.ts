// "Look after your belongings": the one tip that is the same in every city of Spain, so it is written here once and the city template adds it
// at the end of "Tips for event organisers". A city may replace only the first sentence (`page.belongingsIntro` in its file).
const DEFAULT_INTRO = 'Some cities have a reputation for pickpockets, but a little attention is enough.';
const BODY =
  'We often see guests leave a phone on the table when going to the restroom, or hang a bag on the back of a chair on a terrace, where anyone walking by can take it. ' +
  'Hotel receptions are another spot: people leave their things while checking in, and someone in a suit can walk off with a laptop or a suitcase. ' +
  'Keep your belongings with you. This applies anywhere in Spain.';

const DEFAULT_INTRO_ES = 'Algunas ciudades tienen fama de carteristas, pero basta con un poco de atención.';
const BODY_ES =
  'Con frecuencia vemos a invitados dejar el móvil sobre la mesa al ir al baño, o colgar un bolso en el respaldo de una silla en una terraza, donde cualquiera que pase puede llevárselo. ' +
  'Las recepciones de los hoteles son otro punto débil: la gente deja sus cosas mientras hace el registro y alguien con traje puede irse con un portátil o una maleta. ' +
  'Lleva siempre contigo tus pertenencias. Esto vale para cualquier punto de España.';

export const belongingsTip = (intro?: string, lang: 'en' | 'es' = 'en') =>
  lang === 'es'
    ? { label: 'Cuida tus pertenencias', value: `${intro ?? DEFAULT_INTRO_ES} ${BODY_ES}` }
    : { label: 'Look after your belongings', value: `${intro ?? DEFAULT_INTRO} ${BODY}` };
