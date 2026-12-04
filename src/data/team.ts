// The people of /team/, in the order they appear. The page is generated from this list: to add or change a person, edit it here (no design change needed).
// `photo`: file name in src/assets/team/ (montse.jpg, ezequiel.jpg, minerva.jpg, ane.jpg, adriana.jpg, cristina.jpg). While the file does not exist the face and the
// card show a neutral box with the initials. `shortRole`: the short job title under each face.
export interface TeamMember {
  name: string;
  role: string;
  email: string;
  linkedin?: string; // LinkedIn profile URL; the expanded card shows a "LinkedIn" link under the phone and the Person schema gets it as sameAs
  phone?: string; // international format with spaces ("+34 647 80 11 60"); the card shows a tel: link under the email, nothing when absent
  bio: string;
  photo: string;
  pos?: string; // object-position of the photo in the card (default: 50% 15%)
  posFace?: string; // object-position in the round face; falls back to pos
  shortRole: string;
}

export const team: TeamMember[] = [
  {
    name: 'Montse Miranda',
    role: 'Co-founder and Director',
    email: 'miranda@cutt.events',
    phone: '+34 647 80 11 60',
    linkedin: 'https://www.linkedin.com/in/montsemirandacutt/',
    bio: "Montse is the first voice new clients hear and the one returning clients trust. As the main point of contact for both, she keeps a complete view of everything happening on every project, at every moment, so nothing goes unnoticed and every decision is made with the full picture. That instinct was built over a career that began in 1996, from catering and congress organisation to managing the Spanish branch of an international DMC. Based in Valencia for two decades, she built an intimate knowledge of the region. In 2008 she co-founded CUTT/events, and she still leads the company today.",
    photo: 'montse.jpg',
    pos: 'center 30%',
    shortRole: 'Co-founder',
  },
  {
    name: 'Ezequiel Martinez Oliver',
    role: 'Co-founder & Tech Lead',
    email: 'oliver@cutt.events',
    bio: "Ezequiel is the mind behind the way we work. He created and maintains QUOTE/buddy, our own software, which lets us control every detail of a project and stay in constant contact with clients, while keeping collections, payments and accounting up to date behind the scenes. He also keeps the whole team ahead on artificial intelligence, training us on the latest developments and how to apply them to make every stage of a project more efficient. Before co-founding CUTT in 2008, he was Account Director and Branch Office Manager at an international DMC and worked in business development for a London DMC.",
    photo: 'ezequiel.jpg',
    pos: 'center 15%',
    posFace: 'center 0%',
    shortRole: 'Co-founder',
  },
  {
    name: 'Minerva Martinez',
    role: 'Partner & Strategic Accounts Lead',
    email: 'minerva@cutt.events',
    phone: '+34 607 924 994',
    linkedin: 'https://www.linkedin.com/in/minervamartinez/',
    bio: "Minerva leads our operations team and follows every project from the first quotation to the last day on site, with Adriana and Ane as her right and left hand. She began her career as an architect and construction site manager, taking residential building projects from planning to handover, and she brings the same rigour and eye for detail to every event. She started working with CUTT/events in 2010 as an external collaborator, later joined the team, and became a partner in 2019.",
    photo: 'minerva.jpg',
    pos: 'center 25%',
    posFace: 'center 0%',
    shortRole: 'Partner',
  },
  {
    name: 'Ane Barrena Arruti',
    role: 'Event Coordinator',
    email: 'ane@cutt.events',
    bio: "Ane joined CUTT in 2026 and has quickly become a key piece of the team, both in the office and in operations. She holds a master's degree in event management and organisation and a degree in business administration, and spent six years in AIESEC leading teams and national events, experience she now puts to work on every project.",
    photo: 'ane.jpg',
    pos: 'center 30%',
    shortRole: 'Event Coordinator',
  },
  {
    name: 'Adriana Martinez',
    role: 'Account Manager',
    email: 'adriana@cutt.events',
    bio: "Adriana turns complex projects into a plan anyone can follow. She manages events together with clients and suppliers, and hands the operations team an exact, highly detailed day-by-day, so nothing is left to chance on site. With a background in human resources and a master's degree in HR management, she brings an eye for people as much as for processes. She joined CUTT in 2025.",
    photo: 'adriana.jpg',
    pos: 'center 30%',
    shortRole: 'Account Manager',
  },
  {
    name: 'Cristina Peula',
    role: 'On-site Team Coordinator',
    email: 'cristina@cutt.events',
    bio: "Cristina is our essential on-site support. Depending on the event, she takes full responsibility for coordinating the entire operation, joining the project a few days beforehand to make sure everything is perfect. On larger projects she is also a great support to the project manager in charge. Having lived for several years in Ireland and England, she speaks excellent English and is outstanding with people. She has led small incentive groups on her own and worked as part of the team on large congresses and special events, and has been with us since 2012.",
    photo: 'cristina.jpg',
    pos: 'center 30%',
    shortRole: 'On-site Coordinator',
  },
];

// Texts of /team/ around the cards (header, mission and vision). Edit them here.
export const teamIntro =
  'CUTT/events is a boutique DMC that has been creating corporate events and incentive programmes in Spain since 2008. You work directly with the people who plan your programme, supported by a network of trusted freelance colleagues we have worked with for years.';

// Photos of the renewing panel of /team/ (6 tiles on screen, the other 12 in reserve: 18 photos in all) (files in src/assets/team/). `pos`: the object-position of each one inside its tile; `alt`: what the photo shows (the strip itself is decorative for screen readers).
export const teamPhotos = [
  { file: 'team-01.jpg', pos: 'center 40%', alt: "Four team members at a registration table with pink flowers and lanyards, under a tent at an outdoor event" },
  { file: 'team-02.jpg', pos: 'center 35%', alt: "Eight CUTT/events staff in black polo shirts and pink lanyards posing in front of a sponsor wall at an event" },
  { file: 'team-03.jpg', pos: 'center 35%', alt: "Two team members preparing accreditation badges and lanyards at a desk" },
  { file: 'team-04.jpg', pos: 'center 55%', alt: "Three team members in white hard hats among flowers during a venue visit" },
  { file: 'team-05.jpg', pos: 'center 60%', alt: "Team member holding up a printed QR code at an evening event under festive lights" },
  { file: 'team-06.jpg', pos: 'center 55%', alt: "Team members seated at a long white-clothed dinner table on a terrace" },
  { file: 'team-07.jpg', pos: 'center 45%', alt: "Three team members smiling around a bar table during a break" },
  { file: 'team-08.jpg', pos: 'center 40%', alt: "Team working with laptops around a meeting table, some waving at the camera" },
  { file: 'team-09.jpg', pos: 'center 40%', alt: "Two team members at a work desk with laptops, one taking a selfie" },
  { file: 'team-10.jpg', pos: 'center 40%', alt: "Two team members posing with a bouquet in front of a floral gala backdrop" },
  { file: 'team-11.jpg', pos: 'center 40%', alt: "Team member and a colleague in a pink apron holding orange flowers" },
  { file: 'team-12.jpg', pos: 'center 50%', alt: "Team members in a theatre hall with flower arrangements, preparing a gala" },
  { file: 'team-13.jpg', pos: 'center 45%', alt: "Team members in caps and sunglasses taking a selfie in a stadium stand" },
  { file: 'team-14.jpg', pos: 'center 40%', alt: "Team members unpacking welcome bags and boxes at a table" },
  { file: 'team-15.jpg', pos: '40% center', alt: "Two colleagues smiling in a conference room" },
  { file: 'team-16.jpg', pos: 'center 35%', alt: "Team members posing with two giant traditional festival figures at an event venue" },
  { file: 'team-17.jpg', pos: '45% center', alt: "Team member presenting at a screen in a meeting room, others seated at a curved table" },
  { file: 'team-18.jpg', pos: 'center 28%', alt: "Three young team members in white T-shirts taking a selfie under a glass roof" },
];

// On-site crew of /team/: freelance professionals who join projects, always on site (not the permanent team). Only name and photo are shown; nothing is clickable.
// One line per person: the row takes any number. `photo`: file in src/assets/team/.
export interface OnsiteMember {
  name: string;
  photo: string;
  pos?: string;
}

export const onsiteIntro = {
  label: 'ON-SITE TEAM',
  title: 'The crew on the ground',
  text: 'Behind every programme there is a team on the ground: freelance professionals who join us on site and are essential to how we operate.',
};

export const onsite: OnsiteMember[] = [
  { name: 'Begoña López', photo: 'begona.jpg', pos: 'center 30%' },
  { name: 'Georgina Audet', photo: 'georgina.jpg', pos: 'center 25%' },
  { name: 'Luis Salas', photo: 'luis.jpg', pos: 'center 30%' },
];

// ---------------------------------------------------------------------------------------------
// Versión en español (/es/equipo/). Mismas personas, mismo orden; solo cambian los textos. Los géneros siguen los pronombres del texto original.
// ---------------------------------------------------------------------------------------------
const teamEsText: Record<string, Pick<TeamMember, 'role' | 'shortRole' | 'bio'>> = {
  'miranda@cutt.events': {
    role: 'Cofundadora y directora',
    shortRole: 'Cofundadora',
    bio: 'Montse es la primera voz que oyen los clientes nuevos y en quien confían los clientes que repiten. Como principal punto de contacto de ambos, tiene una visión completa de todo lo que ocurre en cada proyecto, en cada momento, de modo que nada pasa desapercibido y cada decisión se toma con toda la información. Ese instinto se forjó a lo largo de una carrera que empezó en 1996, desde el catering y la organización de congresos hasta la dirección de la sede española de una DMC internacional. Establecida en Valencia durante dos décadas, adquirió un conocimiento profundo de la región. En 2008 cofundó CUTT/events y hoy sigue al frente de la empresa.',
  },
  'oliver@cutt.events': {
    role: 'Cofundador y responsable de tecnología',
    shortRole: 'Cofundador',
    bio: 'Ezequiel es la mente detrás de nuestra forma de trabajar. Creó y mantiene QUOTE/buddy, nuestro propio software, que nos permite controlar cada detalle de un proyecto y estar en contacto constante con los clientes, mientras mantiene al día cobros, pagos y contabilidad entre bambalinas. También mantiene a todo el equipo a la vanguardia en inteligencia artificial: nos forma en las últimas novedades y en cómo aplicarlas para hacer más eficiente cada fase de un proyecto. Antes de cofundar CUTT en 2008, fue director de cuentas y director de sucursal en una DMC internacional y trabajó en desarrollo de negocio para una DMC de Londres.',
  },
  'minerva@cutt.events': {
    role: 'Socia y responsable de cuentas estratégicas',
    shortRole: 'Socia',
    bio: 'Minerva dirige nuestro equipo de operaciones y acompaña cada proyecto desde el primer presupuesto hasta el último día en destino, con Adriana y Ane como mano derecha e izquierda. Empezó su carrera como arquitecta y jefa de obra, llevando proyectos de edificación residencial desde la planificación hasta la entrega, y aplica el mismo rigor y atención al detalle a cada evento. Empezó a trabajar con CUTT/events en 2010 como colaboradora externa, más tarde se incorporó al equipo y en 2019 se hizo socia.',
  },
  'ane@cutt.events': {
    role: 'Coordinadora de eventos',
    shortRole: 'Coordinadora de eventos',
    bio: 'Ane se incorporó a CUTT en 2026 y se ha convertido rápidamente en una pieza clave del equipo, tanto en la oficina como en operaciones. Tiene un máster en gestión y organización de eventos y un grado en administración de empresas, y pasó seis años en AIESEC liderando equipos y eventos nacionales, una experiencia que ahora aplica en cada proyecto.',
  },
  'adriana@cutt.events': {
    role: 'Account manager',
    shortRole: 'Account manager',
    bio: 'Adriana convierte proyectos complejos en un plan que cualquiera puede seguir. Gestiona los eventos junto con clientes y proveedores y entrega al equipo de operaciones un día a día exacto y muy detallado, para que nada quede al azar en destino. Con formación en recursos humanos y un máster en gestión de RR. HH., tiene tanto ojo para las personas como para los procesos. Se incorporó a CUTT en 2025.',
  },
  'cristina@cutt.events': {
    role: 'Coordinadora del equipo en destino',
    shortRole: 'Coordinadora en destino',
    bio: 'Cristina es nuestro apoyo esencial en destino. Según el evento, asume la responsabilidad total de coordinar toda la operación y se suma al proyecto unos días antes para asegurarse de que todo esté perfecto. En proyectos más grandes es también un gran apoyo para el project manager responsable. Tras vivir varios años en Irlanda e Inglaterra, habla un inglés excelente y destaca por su trato con las personas. Ha liderado sola pequeños grupos de incentivo y ha trabajado como parte del equipo en grandes congresos y eventos especiales. Está con nosotros desde 2012.',
  },
};

export const teamEs: TeamMember[] = team.map((p) => ({ ...p, ...(teamEsText[p.email] ?? (() => { throw new Error(`Falta la versión en español de ${p.name}`); })()) }));

export const teamIntroEs =
  'CUTT/events es una DMC boutique que crea eventos corporativos y programas de incentivo en España desde 2008. Trabajas directamente con las personas que planifican tu programa, con el apoyo de una red de colaboradores freelance de confianza con los que llevamos años trabajando.';

export const onsiteIntroEs = {
  label: 'EQUIPO EN DESTINO',
  title: 'El equipo sobre el terreno',
  text: 'Detrás de cada programa hay un equipo sobre el terreno: profesionales freelance que se suman a nosotros en destino y son esenciales en nuestra forma de trabajar.',
};

const teamPhotoAltEs: Record<string, string> = {
  'team-01.jpg': 'Cuatro miembros del equipo en una mesa de acreditaciones con flores rosas y acreditaciones colgantes, bajo una carpa en un evento al aire libre',
  'team-02.jpg': 'Ocho personas de CUTT/events con polos negros y acreditaciones rosas posando delante de un panel de patrocinadores en un evento',
  'team-03.jpg': 'Dos miembros del equipo preparando acreditaciones y cordones en una mesa',
  'team-04.jpg': 'Tres miembros del equipo con cascos blancos entre flores durante la visita a un recinto',
  'team-05.jpg': 'Miembro del equipo mostrando un código QR impreso en un evento nocturno bajo luces de fiesta',
  'team-06.jpg': 'Miembros del equipo sentados a una larga mesa de cena con mantel blanco en una terraza',
  'team-07.jpg': 'Tres miembros del equipo sonriendo alrededor de una mesa alta durante una pausa',
  'team-08.jpg': 'Equipo trabajando con portátiles alrededor de una mesa de reuniones, algunos saludando a la cámara',
  'team-09.jpg': 'Dos miembros del equipo en una mesa de trabajo con portátiles, uno de ellos haciéndose un selfie',
  'team-10.jpg': 'Dos miembros del equipo posando con un ramo delante de un fondo floral de gala',
  'team-11.jpg': 'Dos personas del equipo, una con delantal rosa, sosteniendo flores naranjas',
  'team-12.jpg': 'Miembros del equipo en el patio de butacas de un teatro con arreglos florales, preparando una gala',
  'team-13.jpg': 'Miembros del equipo con gorras y gafas de sol haciéndose un selfie en la grada de un estadio',
  'team-14.jpg': 'Miembros del equipo desembalando bolsas de bienvenida y cajas en una mesa',
  'team-15.jpg': 'Dos personas del equipo sonriendo en una sala de conferencias',
  'team-16.jpg': 'Miembros del equipo posando con dos gigantes tradicionales de fiesta en un recinto de eventos',
  'team-17.jpg': 'Miembro del equipo presentando ante una pantalla en una sala de reuniones, con otras personas sentadas a una mesa curva',
  'team-18.jpg': 'Tres jóvenes del equipo con camisetas blancas haciéndose un selfie bajo un techo de cristal',
};

// Fotos del panel de /equipo/ con el texto alternativo en el idioma de la página.
export const teamPhotosFor = (lang: 'en' | 'es') => (lang === 'es' ? teamPhotos.map((p) => ({ ...p, alt: teamPhotoAltEs[p.file] ?? (() => { throw new Error(`Falta el alt en español de ${p.file}`); })() })) : teamPhotos);
