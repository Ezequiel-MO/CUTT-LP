import type { Dep } from './departures';

// Content of the Spain page (/destinations/spain/) that is not in a city file. Edit the texts here.

// The eight Spanish destinations, in menu order. `id` is the id of the destination entry.
export const cities = [
  { id: 'spain/barcelona', name: 'Barcelona', ideal: 'Congresses, gala dinners, incentives by the sea', airport: 'BCN', getting: 'High-speed train from Madrid: about 2 h 30' },
  { id: 'spain/madrid', name: 'Madrid', ideal: 'Congresses, culture and gastronomy, all year round', airport: 'MAD', getting: "Spain's main international hub" },
  { id: 'spain/valencia', name: 'Valencia', ideal: 'Meetings by the beach and modern venues', airport: 'VLC', getting: 'High-speed train from Madrid: about 1 h 50' },
  { id: 'spain/malaga', name: 'Málaga', ideal: 'Incentives with sun and Andalusian culture', airport: 'AGP', getting: 'High-speed train from Madrid: about 2 h 30' },
  { id: 'spain/mallorca', name: 'Mallorca', ideal: 'Incentives with boats, fincas and coves', airport: 'PMI', getting: 'Flight from Barcelona: about 50 min' },
  { id: 'spain/sevilla', name: 'Sevilla', ideal: 'Culture, flamenco and spring incentives', airport: 'SVQ', getting: 'High-speed train from Madrid: from 2 h 30' },
  { id: 'spain/bilbao', name: 'Bilbao', ideal: 'Gastronomy, design and the Basque Country', airport: 'BIO', getting: 'Flight from Madrid: about 1 h' },
  { id: 'spain/alicante', name: 'Alicante', ideal: 'Beach, team building and Mediterranean incentives', airport: 'ALC', getting: 'High-speed train from Madrid: about 2 h 20' },
] as const;

// "Choose your city" feeds the same departures board as the home (components/DeparturesBoard.astro), one row per city, in the order above.
// The board's columns have fixed names, so the city data goes in them and the header names are replaced in ChooseCity.astro:
// city -> city, ideal -> highlight, airport -> date (padded to 7 so the "Airport" header fits over it), getting there -> from. The columns the panel does not show are left empty.
export const cityBoard = cities.map((c) => ({ city: c.name, highlight: c.ideal, date: c.airport.padEnd(7), from: c.getting, type: '', guests: null, status: '' })) as unknown as Dep[];

// Photo strip: the hero of each city first (label for what the hero shows), then the second photo.
export const strip = [
  { id: 'spain/barcelona', label1: 'BARCELONA · EIXAMPLE & SAGRADA FAMÍLIA', label2: 'BARCELONA · PARK GÜELL', file2: 'barcelona-park-guell-mosaic-bench-city-view.jpg', alt2: "Park Güell in Barcelona, with the mosaic bench, Gaudí's gatehouses and the city behind" },
  { id: 'spain/madrid', label1: 'MADRID · PLAZA MAYOR', label2: 'MADRID · GRAN VÍA', file2: 'madrid-gran-via-metropolis-building.jpg', alt2: 'The Metrópolis building at the start of Gran Vía in Madrid under a blue sky' },
  { id: 'spain/valencia', label1: 'VALENCIA · CITY OF ARTS & SCIENCES', label2: 'VALENCIA · CATHEDRAL & MICALET', file2: 'valencia-cathedral-micalet-tower-palms.jpg', alt2: 'Valencia Cathedral and the Micalet bell tower framed by palm trees' },
  { id: 'spain/malaga', label1: 'MÁLAGA · PORT AT SUNSET', label2: 'MÁLAGA · ALCAZABA', file2: 'malaga-alcazaba-courtyard-pool-arches.jpg', alt2: 'Courtyard of the Alcazaba in Málaga with arches, plants and a long reflecting pool' },
  { id: 'spain/mallorca', label1: 'MALLORCA · PALMA CATHEDRAL', label2: 'MALLORCA · TURQUOISE COVE', file2: 'mallorca-turquoise-cove-boats-cliffs.jpg', alt2: 'Turquoise cove in Mallorca with small boats anchored between rocky cliffs' },
  { id: 'spain/sevilla', label1: 'SEVILLA · GIRALDA & CATHEDRAL', label2: 'SEVILLA · REAL ALCÁZAR', file2: 'seville-real-alcazar-mercury-pond-gardens.jpg', alt2: 'Mercury Pond and yellow gallery in the gardens of the Real Alcázar in Seville' },
  { id: 'spain/bilbao', label1: 'BILBAO · CITY & MOUNTAINS', label2: 'BILBAO · GUGGENHEIM', file2: 'bilbao-guggenheim-museum-river-iberdrola-tower.jpg', alt2: 'The Guggenheim Museum Bilbao beside the river, with the Iberdrola Tower behind' },
  { id: 'spain/alicante', label1: 'ALICANTE · SANTA BÁRBARA CASTLE', label2: 'ALICANTE · EXPLANADA', file2: 'alicante-explanada-palm-promenade-wave-mosaic.jpg', alt2: 'Explanada de España in Alicante, a palm-lined promenade with its wave-pattern mosaic' },
] as const;

export const whySpain = {
  text: "Spain is one of the world's leading destinations for meetings and incentives. It ranked third worldwide for international association meetings in 2024, and Barcelona was the world's third congress city in 2025. Our eight Spanish destinations are linked by short domestic flights and the largest high-speed rail network in the EU, so one trip can combine two very different cities. Add sunshine for most of the year, food that is a reason to travel on its own, and venues from Gothic halls to wineries and beach clubs.",
  stats: [
    { value: '3rd', label: 'country in the world for international association meetings', source: 'ICCA 2024' },
    { value: '3rd', label: 'city in the world for congresses: Barcelona', source: 'ICCA 2025' },
    { value: '3,192 km', label: 'of high-speed rail, the largest network in the EU', source: 'Eurostat 2024' },
    { value: '306', label: 'Michelin-starred restaurants', source: 'Michelin Guide 2026' },
    { value: '50', label: 'UNESCO World Heritage Sites', source: 'UNESCO' },
  ],
};

// Two cities in one trip: ids of the destination entries (their hero photos are used).
export const combos = [
  { a: 'spain/madrid', b: 'spain/sevilla', title: 'MADRID + SEVILLA', route: 'HIGH-SPEED TRAIN · FROM 2 H 30', text: "The capital's energy, then Andalusia's patios and flamenco." },
  { a: 'spain/barcelona', b: 'spain/mallorca', title: 'BARCELONA + MALLORCA', route: 'FLIGHT · ABOUT 50 MIN', text: 'City and Mediterranean, then coves, boats and fincas.' },
  { a: 'spain/malaga', b: 'spain/sevilla', title: 'MÁLAGA + SEVILLA', route: 'TRAIN · ABOUT 2 H', text: "Sun and sea on the Costa del Sol, then Seville's monuments." },
  { a: 'spain/madrid', b: 'spain/valencia', title: 'MADRID + VALENCIA', route: 'HIGH-SPEED TRAIN · ABOUT 1 H 50', text: 'Museums and gastronomy, then beach and modern architecture.' },
] as const;

// Own photos only (photo bank in public/, all CUTT/events projects). Order of the page.
// Skipped for lack of an own photo: "Paella contest" (the only paella photo of the bank is from Unsplash).
export const experiences = [
  { title: 'Castells', text: 'Watch, or help build, a human tower: a Catalan tradition listed by UNESCO.', photo: '/banco-fotos/barcelona-castellers-welcome-courtyard-red-carpet', alt: 'Castellers forming a human tower on a red carpet in a lit stone courtyard' },
  { title: 'Winery visit & cooking challenge', text: 'A private tasting among the barrels, then teams compete to cook the best tapas.', photo: '/banco-fotos/catalonia-team-building-winery-tasting-table', alt: 'Round wooden table set for a private tasting among oak barrels in a Catalan winery' },
  { title: 'Sailing regatta', text: 'Teams on the water, with a skipper on board and the coast as a backdrop.', photo: '/banco-fotos/team-building-sailing-regatta-small-boat', alt: 'Small racing sailboat with crew heeling on the water during a regatta' },
  { title: 'Gala dinner in a historic venue', text: 'Gothic halls, cloisters and palaces, opened privately for your group.', photo: '/carrusel/barcelona-gala-dinner-cloister-pink-lighting', alt: 'Round gala tables with white linen in a historic hall lit in warm pink tones' },
  { title: 'Local food markets & tapas', text: 'A guided walk through the markets and the bars locals choose.', photo: '/banco-fotos/catalonia-team-building-cooking-challenge-platter', alt: 'Platter of creative tapas and small plates on a round table after a cooking challenge' },
  { title: 'Formula 1 experience', text: 'VIP suites and paddock access on race weekends.', photo: '/banco-fotos/barcelona-incentive-formula-one-vip-suite', alt: 'VIP suite overlooking the pit lane at a Formula One circuit near Barcelona' },
] as const;

export const spainFaq: { q: string; a: string }[] = [
  { q: 'Why choose Spain for a corporate event?', a: 'Spain combines world-class meeting infrastructure with culture, food and sunshine. It ranked third worldwide for international association meetings in 2024 (ICCA), it has the largest high-speed rail network in the EU, and cities like Barcelona, Madrid and Valencia have venues for every group size.' },
  { q: 'When is the best time to hold an event in Spain?', a: 'For most cities, the best months are April to June and September to November. Winter is mild on the Mediterranean and in Andalusia, so Málaga, Alicante, Valencia and Seville work well from November to March. July and August are hot in the south and very busy on the coast. Each city page has a month-by-month calendar.' },
  { q: 'Which Spanish city is best for my group?', a: 'Barcelona and Madrid suit congresses and large groups; Mallorca, Málaga and Alicante are ideal for incentives with sea and sun; Seville offers culture and flamenco; Bilbao is a great choice for gastronomy and design; Valencia combines meetings with the beach. Tell us your dates and group, and we will recommend the best fit.' },
  { q: 'How do groups travel between Spanish cities?', a: 'By high-speed train or short domestic flights. Madrid is about 2 h 30 from Barcelona, Seville and Málaga by train, and about 1 h 50 from Valencia. Mallorca is about 50 minutes by air from Barcelona.' },
  { q: 'Do you organise events in other parts of Spain?', a: 'Yes. Besides our eight main destinations, we organise programmes in other Spanish cities and regions on request.' },
];

// ─── Spanish version of the Spain page (the structure is the same as the English constants above) ───────────────────
const citiesEs = [
  { id: 'spain/barcelona', name: 'Barcelona', ideal: 'Congresos, cenas de gala e incentivos junto al mar', airport: 'BCN', getting: 'Tren de alta velocidad desde Madrid: unas 2 h 30' },
  { id: 'spain/madrid', name: 'Madrid', ideal: 'Congresos, cultura y gastronomía, todo el año', airport: 'MAD', getting: 'El principal hub internacional de España' },
  { id: 'spain/valencia', name: 'Valencia', ideal: 'Reuniones junto a la playa y recintos modernos', airport: 'VLC', getting: 'Tren de alta velocidad desde Madrid: unas 1 h 50' },
  { id: 'spain/malaga', name: 'Málaga', ideal: 'Incentivos con sol y cultura andaluza', airport: 'AGP', getting: 'Tren de alta velocidad desde Madrid: unas 2 h 30' },
  { id: 'spain/mallorca', name: 'Mallorca', ideal: 'Incentivos con barcos, fincas y calas', airport: 'PMI', getting: 'Vuelo desde Barcelona: unos 50 min' },
  { id: 'spain/sevilla', name: 'Sevilla', ideal: 'Cultura, flamenco e incentivos de primavera', airport: 'SVQ', getting: 'Tren de alta velocidad desde Madrid: desde 2 h 30' },
  { id: 'spain/bilbao', name: 'Bilbao', ideal: 'Gastronomía, diseño y País Vasco', airport: 'BIO', getting: 'Vuelo desde Madrid: aprox. 1 h' },
  { id: 'spain/alicante', name: 'Alicante', ideal: 'Playa, team building e incentivos mediterráneos', airport: 'ALC', getting: 'Tren de alta velocidad desde Madrid: unas 2 h 20' },
] as const;
const cityBoardEs = citiesEs.map((c) => ({ city: c.name, highlight: c.ideal, date: c.airport.padEnd(7), from: c.getting, type: '', guests: null, status: '' })) as unknown as Dep[];

const stripEs: Record<string, { label1: string; label2: string; alt2: string }> = {
  'spain/barcelona': { label1: 'BARCELONA · EIXAMPLE Y SAGRADA FAMÍLIA', label2: 'BARCELONA · PARK GÜELL', alt2: 'El Park Güell de Barcelona, con el banco de mosaico, los pabellones de entrada de Gaudí y la ciudad al fondo' },
  'spain/madrid': { label1: 'MADRID · PLAZA MAYOR', label2: 'MADRID · GRAN VÍA', alt2: 'El edificio Metrópolis al comienzo de la Gran Vía de Madrid bajo un cielo azul' },
  'spain/valencia': { label1: 'VALENCIA · CIUDAD DE LAS ARTES Y LAS CIENCIAS', label2: 'VALENCIA · CATEDRAL Y MICALET', alt2: 'La catedral de Valencia y el campanario del Micalet enmarcados por palmeras' },
  'spain/malaga': { label1: 'MÁLAGA · PUERTO AL ATARDECER', label2: 'MÁLAGA · ALCAZABA', alt2: 'Patio de la Alcazaba de Málaga con arcos, plantas y un largo estanque reflectante' },
  'spain/mallorca': { label1: 'MALLORCA · CATEDRAL DE PALMA', label2: 'MALLORCA · CALA TURQUESA', alt2: 'Cala turquesa de Mallorca con pequeñas barcas ancladas entre acantilados rocosos' },
  'spain/sevilla': { label1: 'SEVILLA · GIRALDA Y CATEDRAL', label2: 'SEVILLA · REAL ALCÁZAR', alt2: 'Estanque de Mercurio y galería amarilla en los jardines del Real Alcázar de Sevilla' },
  'spain/bilbao': { label1: 'BILBAO · CIUDAD Y MONTAÑAS', label2: 'BILBAO · GUGGENHEIM', alt2: 'El Museo Guggenheim Bilbao junto a la ría, con la Torre Iberdrola detrás' },
  'spain/alicante': { label1: 'ALICANTE · CASTILLO DE SANTA BÁRBARA', label2: 'ALICANTE · EXPLANADA', alt2: 'La Explanada de España de Alicante, un paseo flanqueado de palmeras con su mosaico ondulado' },
};
const stripOut = strip.map((s) => ({ ...s, ...stripEs[s.id] }));

const whySpainEs = {
  text: 'España es uno de los principales destinos del mundo para reuniones e incentivos. Ocupó el tercer puesto mundial en reuniones de asociaciones internacionales en 2024, y Barcelona fue la tercera ciudad del mundo en congresos en 2025. Nuestros ocho destinos españoles están unidos por vuelos nacionales cortos y por la mayor red de alta velocidad ferroviaria de la UE, de modo que un solo viaje puede combinar dos ciudades muy distintas. Suma sol durante la mayor parte del año, una gastronomía que es motivo suficiente para viajar y recintos que van de salones góticos a bodegas y beach clubs.',
  stats: [
    { value: '3.º', label: 'país del mundo en reuniones de asociaciones internacionales', source: 'ICCA 2024' },
    { value: '3.ª', label: 'ciudad del mundo en congresos: Barcelona', source: 'ICCA 2025' },
    { value: '3.192 km', label: 'de alta velocidad ferroviaria, la mayor red de la UE', source: 'Eurostat 2024' },
    { value: '306', label: 'restaurantes con estrella Michelin', source: 'Guía Michelin 2026' },
    { value: '50', label: 'Sitios Patrimonio de la Humanidad de la UNESCO', source: 'UNESCO' },
  ],
};

const combosEs = [
  { a: 'spain/madrid', b: 'spain/sevilla', title: 'MADRID + SEVILLA', route: 'TREN DE ALTA VELOCIDAD · DESDE 2 H 30', text: 'La energía de la capital y, después, los patios y el flamenco de Andalucía.' },
  { a: 'spain/barcelona', b: 'spain/mallorca', title: 'BARCELONA + MALLORCA', route: 'VUELO · UNOS 50 MIN', text: 'Ciudad y Mediterráneo y, después, calas, barcos y fincas.' },
  { a: 'spain/malaga', b: 'spain/sevilla', title: 'MÁLAGA + SEVILLA', route: 'TREN · UNAS 2 H', text: 'Sol y mar en la Costa del Sol y, después, los monumentos de Sevilla.' },
  { a: 'spain/madrid', b: 'spain/valencia', title: 'MADRID + VALENCIA', route: 'TREN DE ALTA VELOCIDAD · UNAS 1 H 50', text: 'Museos y gastronomía y, después, playa y arquitectura moderna.' },
] as const;

const experiencesEs = [
  { ...experiences[0], title: 'Castells', text: 'Mira, o ayuda a levantar, una torre humana: una tradición catalana reconocida por la UNESCO.', alt: 'Castellers formando una torre humana sobre una alfombra roja en un patio de piedra iluminado' },
  { ...experiences[1], title: 'Visita a una bodega y reto de cocina', text: 'Una cata privada entre las barricas y, después, los equipos compiten por cocinar las mejores tapas.', alt: 'Mesa redonda de madera preparada para una cata privada entre barricas de roble en una bodega catalana' },
  { ...experiences[2], title: 'Regata a vela', text: 'Equipos sobre el agua, con un patrón a bordo y la costa como telón de fondo.', alt: 'Pequeño velero de regata con la tripulación escorando sobre el agua durante una regata' },
  { ...experiences[3], title: 'Cena de gala en un recinto histórico', text: 'Salones góticos, claustros y palacios, abiertos en privado para tu grupo.', alt: 'Mesas redondas de gala con mantelería blanca en una sala histórica con iluminación en tonos rosados cálidos' },
  { ...experiences[4], title: 'Mercados gastronómicos locales y tapas', text: 'Un paseo guiado por los mercados y los bares que eligen los locales.', alt: 'Bandeja de tapas creativas y platillos sobre una mesa redonda tras un reto de cocina' },
  { ...experiences[5], title: 'Experiencia de Fórmula 1', text: 'Palcos VIP y acceso al paddock en los fines de semana de carrera.', alt: 'Palco VIP con vistas al pit lane de un circuito de Fórmula 1 cerca de Barcelona' },
];

const spainFaqEs: { q: string; a: string }[] = [
  { q: '¿Por qué elegir España para un evento corporativo?', a: 'España combina infraestructuras de reuniones de primer nivel con cultura, gastronomía y sol. Ocupó el tercer puesto mundial en reuniones de asociaciones internacionales en 2024 (ICCA), tiene la mayor red de alta velocidad ferroviaria de la UE y ciudades como Barcelona, Madrid y Valencia cuentan con recintos para todos los tamaños de grupo.' },
  { q: '¿Cuál es la mejor época para celebrar un evento en España?', a: 'Para la mayoría de las ciudades, los mejores meses son de abril a junio y de septiembre a noviembre. El invierno es suave en el Mediterráneo y en Andalucía, así que Málaga, Alicante, Valencia y Sevilla funcionan bien de noviembre a marzo. Julio y agosto son calurosos en el sur y muy concurridos en la costa. Cada página de ciudad incluye un calendario mes a mes.' },
  { q: '¿Qué ciudad española es la mejor para mi grupo?', a: 'Barcelona y Madrid encajan con congresos y grupos grandes; Mallorca, Málaga y Alicante son ideales para incentivos con mar y sol; Sevilla ofrece cultura y flamenco; Bilbao es una gran elección para gastronomía y diseño; Valencia combina reuniones con playa. Cuéntanos tus fechas y tu grupo y te recomendaremos la mejor opción.' },
  { q: '¿Cómo se desplazan los grupos entre ciudades españolas?', a: 'En tren de alta velocidad o en vuelos nacionales cortos. Madrid está a unas 2 h 30 de Barcelona, Sevilla y Málaga en tren, y a unas 1 h 50 de Valencia. Mallorca está a unos 50 minutos en avión desde Barcelona.' },
  { q: '¿Organizáis eventos en otras zonas de España?', a: 'Sí. Además de nuestros ocho destinos principales, organizamos programas en otras ciudades y regiones de España bajo petición.' },
];

export const spainFor = (lang: 'en' | 'es') =>
  lang === 'es'
    ? { cities: citiesEs, cityBoard: cityBoardEs, strip: stripOut, whySpain: whySpainEs, combos: combosEs, experiences: experiencesEs, spainFaq: spainFaqEs }
    : { cities, cityBoard, strip, whySpain, combos, experiences, spainFaq };
