import type { LandingCopy } from './types';

// Planned page URLs from the site architecture. Pages that do not exist yet return 404.
const href = {
  programmes: '/programmes/',
  incentive: '/programmes/incentive-travel/',
  meetings: '/programmes/meetings-congresses/',
  teamBuilding: '/programmes/team-building/',
  specialEvents: '/programmes/special-events-gala-dinners/',
  destinations: '/destinations/',
  cases: '/work/',
  about: '/team/',
  agencies: '/for-agencies/',
  request: '/request-a-proposal/',
  blog: '/blog/',
  contact: '/contact/',
  // The landing has a "Guides" block; until it has its own page, guides live in the blog.
  resources: '/blog/',
  privacy: '/privacy-policy/',
  cookies: '/cookies-policy/',
  legal: '/legal-notice/',
};

// Destination pages, for the menu and the footer.
const destinationLinks = [
  { label: 'Spain', href: '/destinations/spain/' },
  { label: 'Barcelona', href: '/destinations/spain/barcelona/' },
  { label: 'Madrid', href: '/destinations/spain/madrid/' },
  { label: 'Valencia', href: '/destinations/spain/valencia/' },
  { label: 'Mallorca', href: '/destinations/spain/mallorca/' },
  { label: 'Lisbon', href: '/destinations/portugal/lisbon/' },
  { label: 'Milan', href: '/destinations/italy/milan/' },
  { label: 'Prague', href: '/destinations/czech-republic/prague/' },
];

const services = [
  {
    title: 'Incentive travel',
    body: 'Motivate, reward, inspire. Tailor-made itineraries, exclusive experiences, brand integration and on-site coordination, from the first idea to the farewell dinner.',
    link: { label: 'Explore incentive travel', href: href.incentive },
  },
  {
    title: 'Meetings & congresses',
    body: 'Executive meetings to international conferences, fully customised: venue, logistics, AV, hospitality and sustainability, plus event websites, registration and live streaming.',
    link: { label: 'Explore meetings & congresses', href: href.meetings },
  },
  {
    title: 'Team building',
    body: "City exploration, department-focused formats and activities with a CSR component, designed around your team's goals.",
    link: { label: 'Explore team building', href: href.teamBuilding },
  },
  {
    title: 'Special events & gala dinners',
    body: 'Product launches, anniversaries and gala dinners, from black-tie evenings to cultural celebrations and experiential dinners in unconventional venues.',
    link: { label: 'Explore special events', href: href.specialEvents },
  },
];

export const en: LandingCopy = {
  lang: 'en',
  meta: {
    title: 'DMC Spain | Incentive Travel & Corporate Events | CUTT/events',
    description:
      'Boutique DMC in Spain since 2007. Incentive trips, meetings, team building and gala dinners for agencies and corporates. Send your brief to CUTT/events.',
  },
  header: {
    nav: [
      { label: 'Programmes', href: href.programmes, children: services.map((s) => ({ label: s.title, href: s.link.href })) },
      { label: 'Destinations', href: href.destinations, children: destinationLinks },
      { label: 'Work', href: href.cases },
      { label: 'Team', href: href.about },
      { label: 'Blog', href: href.blog },
    ],
    cta: { label: 'Request a proposal', href: href.request },
    overview: 'Overview',
    languageLabel: 'Language',
    menuLabel: 'Menu',
    navLabel: 'Sections',
  },
  heroCastells: {
    eyebrow: 'DMC Spain & Europe',
    h1: 'Corporate Events & Incentive Travel,',
    accent: 'Crafted with Local Soul',
    subtitle: 'We take care of everything else, so you can focus on your guests.',
    destinations: ['Barcelona', 'Madrid', 'Valencia', 'Mallorca', 'Lisbon', 'Milan'],
    primary: { label: 'Request a proposal', href: href.request },
    secondary: { label: 'See our projects', href: href.cases },
    scrollLabel: 'Scroll to the next section',
    legal: {
      copyright: '© CUTT/events',
      links: [
        { label: 'Privacy policy', href: href.privacy },
        { label: 'Cookies policy', href: href.cookies },
        { label: 'Legal notice', href: href.legal },
      ],
    },
  },
  hero: {
    h1: 'DMC Spain: Corporate Events & Incentive Travel, Crafted with Local Soul',
    support: 'We know the destination inside out. You focus on your guests; we take care of everything else.',
    sub: 'CUTT/events is a boutique destination management company based in Barcelona. Since 2007 we have designed and delivered incentive trips, meetings and congresses, team building and gala dinners in Spain and Southern Europe for international agencies, incentive houses and corporate planners.',
    experience: { figure: 'Nearly 20 years', label: "of experience in Spain's events sector" },
    media: { label: '[DATO A CONFIRMAR: vídeo o imagen de portada]' },
    primary: { label: 'Request a proposal', href: '#brief' },
    secondary: { label: 'See our work', href: '#work' },
    micro:
      'Dates, group size and city are enough to start. [DATO A CONFIRMAR: nombre de quien responde] replies within [DATO A CONFIRMAR: plazo de respuesta]. Prefer to chat? WhatsApp us.',
  },
  board: {
    label: 'Sample board',
    choose: 'Choose',
    columns: {
      time: 'Time',
      destination: 'Destination',
      programme: 'Programme',
      group: 'Group',
      remark: 'Remarks',
      status: 'Status',
    },
    rows: [
      {
        time: '09:30',
        destination: 'Barcelona',
        option: 'Barcelona',
        programme: 'Incentive travel',
        group: '150–300',
        remark: '[DATO A CONFIRMAR: consejo local para Barcelona]',
        status: 'now',
        statusLabel: 'Now boarding',
      },
      {
        time: '10:45',
        destination: 'Madrid',
        option: 'Madrid',
        programme: 'Meetings & congresses',
        group: '—',
        remark: '[DATO A CONFIRMAR: consejo local para Madrid]',
        status: 'on-time',
        statusLabel: 'On time',
      },
      {
        time: '12:20',
        destination: 'Bilbao',
        option: 'Bilbao',
        programme: 'Incentive travel',
        group: '150–300',
        remark: '[DATO A CONFIRMAR: consejo local para Bilbao]',
        status: 'on-time',
        statusLabel: 'On time',
      },
      {
        time: '14:05',
        destination: 'Catalonia beyond Barcelona',
        option: 'Catalonia beyond Barcelona',
        programme: 'Special events & gala dinners',
        group: '—',
        remark: '[DATO A CONFIRMAR: consejo local para Cataluña]',
        status: 'on-time',
        statusLabel: 'On time',
      },
      {
        time: '15:40',
        destination: 'Seville',
        option: 'Seville',
        programme: 'Team building',
        group: '—',
        remark: '[DATO A CONFIRMAR: consejo local para Sevilla]',
        status: 'on-time',
        statusLabel: 'On time',
      },
    ],
  },
  pass: {
    label: 'Boarding pass',
    segments: {
      who: { label: 'Who', value: 'Your company' },
      where: { label: 'Where', value: 'Destination' },
      when: { label: 'When', value: 'Dates' },
      count: { label: 'How many', value: 'Participants' },
    },
  },
  proof: [
    { figure: '2007', label: 'Founded in Valencia; Barcelona office open since around 2010' },
    {
      figure: '150–300',
      label: 'Participants in the incentive groups we have run in Barcelona, Madrid, Bilbao and Milan',
    },
    { figure: 'Nearly 20 years', label: 'Working with the same top-tier local suppliers' },
    { figure: '12', label: 'Destinations across Spain, Portugal, Andorra, Italy and Austria' },
    { figure: '[DATO A CONFIRMAR: nº de eventos realizados]', label: 'Events delivered' },
    { figure: '[DATO A CONFIRMAR: nº de idiomas del equipo]', label: 'Languages spoken by the team' },
  ],
  audience: {
    h2: 'Built for the people who plan, sell and run events',
    intro: 'Whether you own the client relationship or the budget, we work as your local team in Spain.',
    cards: [
      {
        title: 'International agencies',
        body: 'You bring the client and the brief. We bring the local ground team: venues, suppliers, logistics and on-site delivery. [DATO A CONFIRMAR: condiciones para agencias: tarifas netas o comisión]',
      },
      {
        title: 'Incentive houses',
        body: 'Programmes for groups of 150 to 300 participants in cities such as Barcelona, Madrid, Bilbao or Milan, built around exclusive experiences and flawless logistics.',
      },
      {
        title: 'Corporate planners',
        body: 'From executive board meetings to international conferences, with event websites, registration and hybrid formats when you need them.',
      },
    ],
    link: { label: 'See how we work with agencies', href: href.agencies },
  },
  services: {
    h2: 'Four ways we bring your event to life in Spain',
    items: services,
    more: { label: 'All programmes', href: href.programmes },
  },
  destinations: {
    h2: 'Where we deliver',
    intro:
      'Our home base is Barcelona, and we work with local suppliers we have known for nearly 20 years. Choose a city to see venues, hotels and sample programmes.',
    spainLabel: 'Spain',
    // Plain names for now: a city becomes a link only once its page has real content.
    spain: [
      'Barcelona (our operational hub)',
      'Madrid',
      'Valencia (where CUTT began in 2007)',
      'Málaga',
      'Mallorca',
      'Seville',
      'Bilbao',
    ],
    catalonia: {
      title: 'Catalonia beyond Barcelona [DATO A CONFIRMAR: cobertura de la Costa Brava, Girona y Bages]',
      body: 'monasteries, wineries and industrial heritage within reach of Barcelona, from Sant Benet to the Güell Colony.',
    },
    beyondLabel: 'Beyond Spain, on request',
    beyond: ['Lisbon', 'Porto', 'Andorra', 'Milan', 'Rome', 'Vienna'],
    stat: {
      text: 'Spain ranked third in the world for international association congresses in 2024, with Barcelona first among cities',
      source: {
        label: 'Tourspain, ICCA 2024',
        href: 'https://www.tourspain.es/en/b2b/mice-expansion-spain-cities-icca-ranking/',
      },
      check: '[DATO A CONFIRMAR: comprobar cifra con la publicación oficial de ICCA]',
    },
    cta: { label: 'Tell us your destination', href: '#brief' },
    more: { label: 'All destinations', href: href.destinations },
  },
  why: {
    h2: 'Why planners choose a boutique DMC',
    pillars: [
      {
        title: 'Local knowledge, not a directory',
        body: 'We started in Valencia in 2007 and have worked from Barcelona since [DATO A CONFIRMAR: año exacto de la oficina de Barcelona]. We know which venue suits which group, because we have worked with the same local suppliers for nearly 20 years.',
      },
      {
        title:
          'The people who run the company run your event [DATO A CONFIRMAR: ¿los socios gestionan directamente cada proyecto?]',
        body: 'Montse, Oliver and Minerva lead the projects, supported by a long-standing network of freelance professionals and an on-site operations team. [DATO A CONFIRMAR: confirmar nombres del equipo]',
      },
      {
        title: 'A proposal you can follow',
        body: 'Our own software takes each programme from quote to invoice, so you can see how the budget is built and track it. [DATO A CONFIRMAR: confirmar que el software es propio] [DATO A CONFIRMAR: ¿se entrega presupuesto desglosado?]',
      },
      {
        title: 'Events with purpose',
        body: 'From team building with a CSR component to a full-day gala at the Monastery of Sant Benet [DATO A CONFIRMAR: aprobación para nombrar el venue], we design programmes with an authentic local essence and a positive impact.',
      },
    ],
    code: 'Gate',
    line: 'Originality, authenticity and a strong local essence in everything we deliver.',
  },
  process: {
    h2: 'From brief to delivery in four steps',
    steps: [
      { title: 'Brief', body: 'Tell us dates, group size, city and goal. A short form is enough.' },
      {
        title: 'Proposal',
        body: 'We come back with a programme, venue options and an itemised budget within [DATO A CONFIRMAR: plazo de primera propuesta].',
      },
      {
        title: 'Fine-tune',
        body: "We adjust the programme with you until it fits your client's objectives and budget.",
      },
      {
        title: 'Delivery',
        body: 'Our team runs the event on site, and invoicing follows from the same quote.',
      },
    ],
    cta: { label: 'Start with a brief', href: href.request },
  },
  work: {
    h2: 'Recent work',
    intro:
      'A selection of projects we have delivered. Ask us for incentive references [DATO A CONFIRMAR: ¿se pueden compartir referencias de incentivo bajo petición?].',
    caption: 'Projects delivered',
    columns: { date: 'Date', place: 'City', event: 'Project', status: 'Status' },
    cases: [
      {
        event: 'XVI Congress of Myasthenia',
        place: 'Madrid',
        date: 'February 2023',
        body: 'Event website, registration, YouTube live stream and a hybrid general assembly with Zoom voting. Participants: [DATO A CONFIRMAR: nº de participantes]. Quote: [DATO A CONFIRMAR: cita del cliente]',
      },
      {
        event: 'Professional Gardening Forum with Gremi de Jardiners',
        place: 'Mollerussa',
        date: '18–19 March 2024',
        body: 'Registration website, sponsor engagement, stand layout, photocalls, welcome packs and four staff members on site. Participants: [DATO A CONFIRMAR: nº de participantes]',
      },
      {
        event: 'ASEM Congress',
        place: 'Madrid, Hotel Exe Convention Plaza',
        date: '2024',
        body: 'Registration and accreditation, event website and photocalls. Participants: [DATO A CONFIRMAR: nº de participantes]',
      },
      {
        event: 'Viles Florides Gala',
        place: 'Sant Fruitós de Bages',
        date: '2025',
        body: 'A full-day programme with a gymkhana, a visit to the Monastery of Sant Benet, dinner with an a cappella performance and a live cooking show. Participants: [DATO A CONFIRMAR: nº de participantes]',
      },
      {
        event:
          '[DATO A CONFIRMAR: caso de incentivo de 150 a 300 participantes, anonimizado si es necesario: destino, año, nº de participantes, programa]',
        body: '',
      },
    ],
    departed: 'Departed',
    link: { label: 'See all case studies', href: href.cases },
  },
  // Before launch: show only confirmed items; with nothing confirmed, hide the block.
  trust: {
    h2: 'Trusted by planners, backed by the industry',
    testimonial: {
      quote: '"[DATO A CONFIRMAR: cita textual]"',
      author: '[DATO A CONFIRMAR: nombre, cargo, empresa y permiso de publicación]',
    },
    items: [
      { label: 'Clients', value: '[DATO A CONFIRMAR: logos con autorización]' },
      {
        label: 'Memberships',
        value: '[DATO A CONFIRMAR: SITE, MPI, Spain DMCs, convention bureaus u otras, solo las vigentes]',
      },
      {
        label: 'Guarantees',
        value:
          '[DATO A CONFIRMAR: licencia de agencia de viajes, nº; seguro de responsabilidad civil, aseguradora y cobertura; certificaciones]',
      },
      { label: 'Google rating', value: '[DATO A CONFIRMAR: nota y nº de reseñas, solo si existen]' },
    ],
  },
  team: {
    h2: 'The people behind your event',
    intro: 'A small team with decades of experience in Spanish tourism and events. You will know who to call.',
    people: [
      {
        name: 'Montse Miranda',
        role: 'Co-founder and Director, with over 30 years of experience in tourism.',
        languages: '[DATO A CONFIRMAR]',
      },
      {
        name: 'Oliver Martinez',
        role: 'Owner and Director of Operations; developed our in-house software.',
        languages: '[DATO A CONFIRMAR]',
      },
      {
        name: 'Minerva Martinez',
        role: 'Strategic Accounts Lead and licensed architect; joined as third partner.',
        languages: '[DATO A CONFIRMAR]',
      },
      { name: 'Cristina Peula', role: 'On-site operations.' },
      { name: 'Adriana Martínez', role: 'Pre-event planning and confirmations.' },
    ],
    caption: 'Team',
    columns: { name: 'Name', role: 'Role', languages: 'Languages' },
    pending: '[DATO A CONFIRMAR: fotos y biografías actualizadas]',
    link: { label: 'Meet the whole team', href: href.about },
  },
  resources: {
    h2: 'Guides for planners',
    intro: 'Straight answers for anyone organising an event in Spain.',
    guides: [
      'What is a DMC, and when do you need one in Spain?',
      'DMC or event agency: how to choose',
      'Incentive destinations in Spain compared: Barcelona, Madrid, Valencia, Málaga, Mallorca and Seville',
    ],
    download:
      'Download: CUTT/events DMC profile (PDF) [DATO A CONFIRMAR: crear el PDF con servicios, destinos, casos y contacto]',
  },
  faq: {
    h2: 'Frequently asked questions',
    items: [
      {
        q: 'What does a DMC do?',
        a: 'A destination management company is your local operator in the destination. It selects venues and suppliers, manages transport and logistics, designs the programme with local knowledge and runs it on site. CUTT/events does this for incentive trips, meetings and congresses, team building and special events in Spain and Southern Europe.',
      },
      {
        q: 'What is the difference between a DMC and an event agency?',
        a: 'An event agency typically designs and produces an event wherever it takes place. A DMC specialises in a destination and supplies the local knowledge, supplier network and on-site team, often working with the agency or company that owns the client relationship. We work with international agencies, incentive houses and corporate planners.',
      },
      {
        q: 'Which destinations do you cover?',
        a: 'Mainly Spain (Barcelona, Madrid, Valencia, Mallorca and Málaga, among others), plus Lisbon, Milan, Prague and other European cities.',
      },
      {
        q: 'What group sizes can you handle?',
        a: 'We have run incentive trips for groups of 150 to 300 participants in Barcelona, Madrid, Bilbao and Milan. [DATO A CONFIRMAR: tamaño mínimo y máximo de grupo]',
      },
      {
        q: 'How far in advance should I contact you?',
        a: '[DATO A CONFIRMAR: antelación mínima recomendada por tipo de programa]',
      },
      {
        q: 'How fast will I get a proposal?',
        a: '[DATO A CONFIRMAR: plazo de primera respuesta y de primera propuesta]',
      },
      {
        q: 'Can you run hybrid or streamed events?',
        a: 'Yes. We have delivered congresses with event websites, registration, live streaming and hybrid assemblies with online voting.',
      },
      {
        q: 'How do you charge?',
        a: '[DATO A CONFIRMAR: modelo de honorarios, por ejemplo fee fijo, margen o mezcla, y qué se desglosa]',
      },
      {
        q: 'Which languages does your team speak?',
        a: '[DATO A CONFIRMAR: lista de idiomas]',
      },
    ],
    show: 'Show',
    hide: 'Hide',
  },
  photos: {
    credit: 'Photo',
    items: {
      barcelona: {
        place: 'Barcelona',
        alt: 'Barcelona seen from Parc Güell on a hazy morning: the Eixample grid of rooftops, cranes at the Sagrada Família and the sea on the horizon.',
      },
      madrid: {
        place: 'Madrid',
        alt: 'Rooftops in central Madrid in daylight, with an ornate stone building and a clock on its colonnade and a flag in the foreground, and a tall tower in the distance.',
      },
      valencia: {
        place: 'Valencia',
        alt: 'The City of Arts and Sciences in Valencia at dusk, with its long white buildings beside a turquoise pool.',
      },
      bilbao: {
        place: 'Bilbao',
        alt: 'The Nervión river in Bilbao on an overcast day, with the Ribera market and the riverside housing.',
      },
      'sant-benet': {
        place: 'Sant Benet de Bages',
        alt: 'The Monastery of Sant Benet de Bages seen across open ground under a blue sky, with its stone walls, round apse and bell towers.',
      },
      penedes: {
        place: 'Penedès',
        alt: 'Rows of vines in the Penedès wine country, with a rust-coloured track and low hills under a pale sky.',
      },
    },
  },
  brief: {
    h2: 'Tell us about your event',
    sub: 'Share the basics. We will reply with questions or a first proposal within [DATO A CONFIRMAR: plazo de respuesta].',
    requiredNote: '* Required',
    pending: '[DATO A CONFIRMAR: destino del formulario, correo o CRM (P-26)]',
    fields: {
      name: 'Full name',
      email: 'Work email',
      company: 'Company',
      destination: {
        label: 'Destination',
        options: [
          'Barcelona',
          'Madrid',
          'Valencia',
          'Málaga',
          'Mallorca',
          'Seville',
          'Bilbao',
          'Catalonia beyond Barcelona',
          'Portugal',
          'Other',
          'I need recommendations',
        ],
      },
      participants: 'Number of participants',
      dates: { label: 'Approximate dates', help: 'A rough month or range is fine.' },
      role: {
        label: 'I am a…',
        options: ['International agency', 'Incentive house', 'Corporate planner', 'Association', 'Other'],
      },
      programme: {
        label: 'Programme type',
        options: ['Incentive', 'Meeting or congress', 'Team building', 'Special event', 'Not sure'],
      },
      budget: {
        label: 'Budget range',
        help: 'Per person or total, whichever you have. It helps us propose the right options.',
        ranges: '[DATO A CONFIRMAR: rangos de presupuesto]',
      },
      phone: 'Phone or WhatsApp',
      message: 'Tell us more',
      attachment: {
        label: 'Attach a brief (PDF or DOC)',
        help: 'Optional. We treat your brief as confidential.',
      },
    },
    consent: {
      text: 'I agree that CUTT/events uses my details to answer this request.',
      privacy: { label: 'Privacy policy', href: href.privacy },
    },
    button: 'Send my brief',
    success:
      'Thank you, {name}. We have your brief. [DATO A CONFIRMAR: nombre de quien responde] will write to {email} within [DATO A CONFIRMAR: plazo de respuesta]. Need to talk sooner? WhatsApp us on [DATO A CONFIRMAR: nº WhatsApp Business].',
    error: 'Something went wrong and your brief was not sent. Please try again or email hola@cutt.events.',
    alternatives: { email: 'Prefer to email?', call: 'Call', whatsapp: 'WhatsApp' },
  },
  footer: {
    languageLabel: 'Language',
    tagline: 'Corporate events with purpose, style and local soul.',
    address: 'Vallsolana Garden Business Park, Camí de Can Camps, 17-19, 08174 Sant Cugat del Vallès, Barcelona',
    labels: { visit: 'Visit us', call: 'Call us', email: 'Email us', whatsapp: 'WhatsApp', hours: 'Office hours' },
    hours: 'Monday to Friday, 9:00–18:00 (Spain time)',
    urgent: 'For urgent matters outside office hours.',
    cta: { label: 'Request a proposal', href: href.request },
    columns: [
      { heading: 'Programmes', items: services.map((s) => ({ label: s.title, href: s.link.href })) },
      { heading: 'Destinations', items: destinationLinks },
      {
        heading: 'Company',
        items: [
          { label: 'Team', href: href.about },
          { label: 'Work', href: href.cases },
          { label: 'For agencies', href: href.agencies },
          { label: 'Blog', href: href.blog },
          { label: 'Contact', href: href.contact },
        ],
      },
      {
        heading: 'Legal',
        items: [
          { label: 'Privacy policy', href: href.privacy },
          { label: 'Cookies policy', href: href.cookies },
          { label: 'Legal notice', href: href.legal },
        ],
      },
    ],
    // The legal-details line (the field keeps its original name).
    memberships: 'CUTTING EDGE EVENTS, S.L. · CIF B97963813 · Registro Mercantil de Barcelona, Volum 46063, Foli 168, Full B 508314, Inscripció 2 · Travel Agency Licence CV-m1210-V',
    legal: '© 2026 CUTTING EDGE EVENTS, S.L. (CUTT/events). All rights reserved.',
  },
};
