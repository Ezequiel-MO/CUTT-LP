import type { LandingCopy } from './types';

// URLs previstas en la arquitectura del sitio. Las páginas que aún no existen dan 404.
const href = {
  incentive: '/es/viajes-de-incentivo/',
  meetings: '/es/reuniones-y-congresos/',
  teamBuilding: '/es/team-building/',
  specialEvents: '/es/eventos-especiales-y-cenas-de-gala/',
  destinations: '/es/destinos/',
  cases: '/es/casos/',
  about: '/es/nosotros/',
  contact: '/es/contacto/',
  resources: '/es/recursos/',
  privacy: '/es/privacidad/',
  cookies: '/es/cookies/',
  legal: '/es/aviso-legal/',
};

const services = [
  {
    title: 'Viajes de incentivo',
    body: 'Motivar, premiar, inspirar. Itinerarios a medida, experiencias exclusivas, integración de marca y coordinación en destino, desde la primera idea hasta la cena de despedida.',
    link: { label: 'Ver viajes de incentivo', href: href.incentive },
  },
  {
    title: 'Reuniones y congresos',
    body: 'De reuniones ejecutivas a conferencias internacionales, totalmente a medida: recinto, logística, audiovisuales, hospitality y sostenibilidad, además de web del evento, registro y retransmisión en directo.',
    link: { label: 'Ver reuniones y congresos', href: href.meetings },
  },
  {
    title: 'Team building',
    body: 'Exploración de ciudad, formatos por departamento y actividades con componente de RSC, diseñados en torno a los objetivos de tu equipo.',
    link: { label: 'Ver team building', href: href.teamBuilding },
  },
  {
    title: 'Eventos especiales y cenas de gala',
    body: 'Lanzamientos de producto, aniversarios y cenas de gala, desde veladas de etiqueta hasta celebraciones culturales y cenas experienciales en espacios poco convencionales.',
    link: { label: 'Ver eventos especiales', href: href.specialEvents },
  },
];

export const es: LandingCopy = {
  lang: 'es',
  meta: {
    title: 'DMC España | Incentivos y eventos corporativos | CUTT/events',
    description:
      'DMC boutique en España desde 2007. Viajes de incentivo, reuniones, team building y cenas de gala para agencias y empresas. Cuéntanos tu evento.',
  },
  header: {
    nav: [
      { label: 'Viajes de incentivo', href: href.incentive },
      { label: 'Reuniones y congresos', href: href.meetings },
      { label: 'Team building', href: href.teamBuilding },
      { label: 'Eventos especiales', href: href.specialEvents },
      { label: 'Destinos', href: href.destinations },
      { label: 'Casos', href: href.cases },
      { label: 'Nosotros', href: href.about },
      { label: 'Contacto', href: href.contact },
    ],
    cta: { label: 'Pedir propuesta', href: '#brief' },
    languageLabel: 'Idioma',
  },
  hero: {
    h1: 'DMC España: eventos corporativos e incentivos con esencia local',
    sub: 'CUTT/events es una DMC boutique con sede en Barcelona. Desde 2007 diseñamos y ejecutamos viajes de incentivo, reuniones y congresos, team building y cenas de gala en España y el sur de Europa para agencias internacionales, incentive houses y planificadores corporativos.',
    primary: { label: 'Pedir propuesta', href: '#brief' },
    secondary: { label: 'Ver proyectos', href: '#work' },
    micro:
      'Con fechas, número de personas y ciudad ya podemos empezar. [DATO A CONFIRMAR: nombre de quien responde] responde en [DATO A CONFIRMAR: plazo de respuesta]. ¿Prefieres escribirnos? Habla con nosotros por WhatsApp.',
  },
  proof: [
    { figure: '2007', label: 'Fundada en Valencia; oficina en Barcelona desde alrededor de 2010' },
    {
      figure: '150–300',
      label: 'Participantes en los grupos de incentivo que hemos gestionado en Barcelona, Madrid, Bilbao y Milán',
    },
    { figure: 'Casi 20 años', label: 'Trabajando con los mismos proveedores locales de primer nivel' },
    { figure: '12', label: 'Destinos en España, Portugal, Andorra, Italia y Austria' },
    { figure: '[DATO A CONFIRMAR: nº de eventos realizados]', label: 'Eventos realizados' },
    { figure: '[DATO A CONFIRMAR: nº de idiomas del equipo]', label: 'Idiomas que habla el equipo' },
  ],
  audience: {
    h2: 'Para quienes planifican, venden y dirigen eventos',
    intro: 'Tengas la relación con el cliente o el presupuesto, trabajamos como tu equipo local en España.',
    cards: [
      {
        title: 'Agencias internacionales',
        body: 'Tú aportas el cliente y el brief. Nosotros ponemos el equipo local: recintos, proveedores, logística y ejecución en destino. [DATO A CONFIRMAR: condiciones para agencias: tarifas netas o comisión]',
      },
      {
        title: 'Incentive houses',
        body: 'Programas para grupos de 150 a 300 participantes en ciudades como Barcelona, Madrid, Bilbao o Milán, con experiencias exclusivas y una logística impecable.',
      },
      {
        title: 'Planificadores corporativos',
        body: 'Desde consejos de dirección hasta conferencias internacionales, con web del evento, registro y formatos híbridos cuando los necesites.',
      },
    ],
    link: { label: 'Cómo trabajamos con agencias', href: '#how-we-work' },
  },
  services: {
    h2: 'Cuatro formas de dar vida a tu evento en España',
    items: services,
  },
  destinations: {
    h2: 'Dónde trabajamos',
    intro:
      'Nuestra base está en Barcelona y trabajamos con proveedores locales que conocemos desde hace casi 20 años. Elige una ciudad para ver recintos, hoteles y programas de ejemplo.',
    spainLabel: 'España',
    // De momento solo nombres: una ciudad pasa a ser enlace cuando su página tenga contenido real.
    spain: [
      'Barcelona (nuestro centro operativo)',
      'Madrid',
      'Valencia (donde nació CUTT en 2007)',
      'Málaga',
      'Mallorca',
      'Sevilla',
      'Bilbao',
    ],
    catalonia: {
      title: 'Cataluña más allá de Barcelona [DATO A CONFIRMAR: cobertura de la Costa Brava, Girona y Bages]',
      body: 'monasterios, bodegas y patrimonio industrial a poca distancia de Barcelona, de Sant Benet a la Colònia Güell.',
    },
    beyondLabel: 'Fuera de España, bajo petición',
    beyond: ['Lisboa', 'Oporto', 'Andorra', 'Milán', 'Roma', 'Viena'],
    stat: {
      text: 'España fue tercer país del mundo en congresos internacionales de asociaciones en 2024, con Barcelona primera entre las ciudades',
      source: {
        label: 'Tourspain, ICCA 2024',
        href: 'https://www.tourspain.es/en/b2b/mice-expansion-spain-cities-icca-ranking/',
      },
      check: '[DATO A CONFIRMAR: comprobar cifra con la publicación oficial de ICCA]',
    },
    cta: { label: 'Cuéntanos tu destino', href: '#brief' },
  },
  why: {
    h2: 'Por qué los planificadores eligen una DMC boutique',
    pillars: [
      {
        title: 'Conocimiento local, no un directorio',
        body: 'Empezamos en Valencia en 2007 y operamos desde Barcelona desde alrededor de 2010. Sabemos qué recinto encaja con cada grupo porque llevamos casi 20 años trabajando con los mismos proveedores locales.',
      },
      {
        title:
          'Quienes dirigen la empresa dirigen tu evento [DATO A CONFIRMAR: ¿los socios gestionan directamente cada proyecto?]',
        body: 'Montse, Oliver y Minerva lideran los proyectos, con el apoyo de una red estable de profesionales autónomos y de un equipo de operaciones en destino.',
      },
      {
        title: 'Una propuesta que puedes seguir',
        body: 'Nuestro software propio lleva cada programa del presupuesto a la factura, para que veas cómo se construye el coste y puedas hacerle seguimiento. [DATO A CONFIRMAR: ¿se entrega presupuesto desglosado?]',
      },
      {
        title: 'Eventos con propósito',
        body: 'Desde team building con componente de RSC hasta una jornada de gala completa en el Monasterio de Sant Benet, diseñamos programas de esencia local auténtica y con impacto positivo.',
      },
    ],
    line: 'Originalidad, autenticidad y una fuerte esencia local en todo lo que hacemos.',
  },
  process: {
    h2: 'Del brief a la ejecución en cuatro pasos',
    steps: [
      {
        title: 'Brief',
        body: 'Cuéntanos fechas, número de personas, ciudad y objetivo. Con un formulario corto basta.',
      },
      {
        title: 'Propuesta',
        body: 'Volvemos con un programa, opciones de recinto y un presupuesto desglosado en [DATO A CONFIRMAR: plazo de primera propuesta].',
      },
      {
        title: 'Ajuste',
        body: 'Adaptamos el programa contigo hasta que encaje con los objetivos y el presupuesto de tu cliente.',
      },
      {
        title: 'Ejecución',
        body: 'Nuestro equipo dirige el evento en destino y la facturación sale del mismo presupuesto.',
      },
    ],
    cta: { label: 'Empieza con un brief', href: '#brief' },
  },
  work: {
    h2: 'Proyectos recientes',
    intro:
      'Una selección de proyectos que hemos ejecutado. Pídenos referencias de incentivos [DATO A CONFIRMAR: ¿se pueden compartir referencias de incentivo bajo petición?].',
    cases: [
      {
        title: 'XVI Congreso de Miastenia, Madrid, febrero de 2023',
        body: 'Web del evento, registro, retransmisión en directo por YouTube y asamblea general híbrida con votación por Zoom. Participantes: [DATO A CONFIRMAR: nº de participantes]. Cita: [DATO A CONFIRMAR: cita del cliente]',
      },
      {
        title: 'Fòrum de Jardineria Professional con el Gremi de Jardiners, Mollerussa, 18 y 19 de marzo de 2024',
        body: 'Web de inscripción, captación de patrocinadores, distribución de stands, photocalls, welcome packs y cuatro personas de nuestro equipo en el evento. Participantes: [DATO A CONFIRMAR: nº de participantes]',
      },
      {
        title: 'Congreso ASEM 2024, Madrid, Hotel Exe Convention Plaza',
        body: 'Registro y acreditación, web del evento y photocalls. Participantes: [DATO A CONFIRMAR: nº de participantes]',
      },
      {
        title: 'Gala Viles Florides 2025, Sant Fruitós de Bages',
        body: 'Jornada completa con gymkhana, visita al Monasterio de Sant Benet, cena con actuación a cappella y showcooking. Participantes: [DATO A CONFIRMAR: nº de participantes]',
      },
      {
        title:
          '[DATO A CONFIRMAR: caso de incentivo de 150 a 300 participantes, anonimizado si es necesario: destino, año, nº de participantes, programa]',
        body: '',
      },
    ],
    link: { label: 'Ver todos los casos', href: href.cases },
  },
  // Antes de publicar: mostrar solo lo confirmado; sin nada confirmado, ocultar el bloque.
  trust: {
    h2: 'La confianza de los planificadores, el aval del sector',
    testimonial: {
      quote: '"[DATO A CONFIRMAR: cita textual]"',
      author: '[DATO A CONFIRMAR: nombre, cargo, empresa y permiso de publicación]',
    },
    items: [
      { label: 'Clientes', value: '[DATO A CONFIRMAR: logos con autorización]' },
      {
        label: 'Membresías',
        value: '[DATO A CONFIRMAR: SITE, MPI, Spain DMCs, convention bureaus u otras, solo las vigentes]',
      },
      {
        label: 'Garantías',
        value:
          '[DATO A CONFIRMAR: licencia de agencia de viajes, nº; seguro de responsabilidad civil, aseguradora y cobertura; certificaciones]',
      },
      { label: 'Valoración en Google', value: '[DATO A CONFIRMAR: nota y nº de reseñas, solo si existen]' },
    ],
  },
  team: {
    h2: 'Las personas detrás de tu evento',
    intro: 'Un equipo pequeño con décadas de experiencia en turismo y eventos en España. Sabrás a quién llamar.',
    people: [
      {
        name: 'Montse Miranda',
        role: 'Cofundadora y directora, con más de 30 años de experiencia en turismo.',
        languages: '[DATO A CONFIRMAR]',
      },
      {
        name: 'Oliver Martinez',
        role: 'Propietario y director de operaciones; desarrolló nuestro software propio.',
        languages: '[DATO A CONFIRMAR]',
      },
      {
        name: 'Minerva Martinez',
        role: 'Responsable de cuentas estratégicas y arquitecta colegiada; se incorporó como tercera socia.',
        languages: '[DATO A CONFIRMAR]',
      },
      { name: 'Cristina Peula', role: 'Operaciones en destino.' },
      { name: 'Adriana Martínez', role: 'Planificación previa y confirmaciones.' },
    ],
    languagesLabel: 'Idiomas:',
    pending: '[DATO A CONFIRMAR: fotos y biografías actualizadas]',
    link: { label: 'Conoce al equipo completo', href: href.about },
  },
  resources: {
    h2: 'Guías para planificadores',
    intro: 'Respuestas directas para quien organiza un evento en España.',
    guides: [
      'Qué es una DMC y cuándo necesitas una en España',
      'DMC o agencia de eventos: cómo elegir',
      'Destinos de incentivo en España comparados: Barcelona, Madrid, Valencia, Málaga, Mallorca y Sevilla',
    ],
    download:
      'Descarga: Perfil DMC de CUTT/events (PDF) [DATO A CONFIRMAR: crear el PDF con servicios, destinos, casos y contacto]',
  },
  faq: {
    h2: 'Preguntas frecuentes',
    items: [
      {
        q: '¿Qué hace una DMC?',
        a: 'Una empresa de gestión de destinos (DMC) es tu operador local en el destino. Selecciona recintos y proveedores, gestiona transporte y logística, diseña el programa con conocimiento local y lo ejecuta en destino. CUTT/events lo hace para viajes de incentivo, reuniones y congresos, team building y eventos especiales en España y el sur de Europa.',
      },
      {
        q: '¿Qué diferencia hay entre una DMC y una agencia de eventos?',
        a: 'Una agencia de eventos suele diseñar y producir un evento allí donde se celebre. Una DMC se especializa en un destino y aporta el conocimiento local, la red de proveedores y el equipo en destino, a menudo trabajando con la agencia o empresa que tiene la relación con el cliente. Trabajamos con agencias internacionales, incentive houses y planificadores corporativos.',
      },
      {
        q: '¿Qué destinos cubrís?',
        a: 'En España: Barcelona, Madrid, Valencia, Málaga, Mallorca, Sevilla y Bilbao. También trabajamos en Lisboa, Oporto, Andorra, Milán, Roma y Viena bajo petición.',
      },
      {
        q: '¿Qué tamaño de grupo podéis gestionar?',
        a: 'Hemos gestionado viajes de incentivo para grupos de 150 a 300 participantes en Barcelona, Madrid, Bilbao y Milán. [DATO A CONFIRMAR: tamaño mínimo y máximo de grupo]',
      },
      {
        q: '¿Con cuánta antelación debo contactaros?',
        a: '[DATO A CONFIRMAR: antelación mínima recomendada por tipo de programa]',
      },
      {
        q: '¿Cuánto tardaré en recibir una propuesta?',
        a: '[DATO A CONFIRMAR: plazo de primera respuesta y de primera propuesta]',
      },
      {
        q: '¿Podéis organizar eventos híbridos o en streaming?',
        a: 'Sí. Hemos ejecutado congresos con web del evento, registro, retransmisión en directo y asambleas híbridas con votación online.',
      },
      {
        q: '¿Cómo cobráis?',
        a: '[DATO A CONFIRMAR: modelo de honorarios, por ejemplo fee fijo, margen o mezcla, y qué se desglosa]',
      },
      {
        q: '¿Qué idiomas habla vuestro equipo?',
        a: '[DATO A CONFIRMAR: lista de idiomas]',
      },
    ],
  },
  brief: {
    h2: 'Cuéntanos tu evento',
    sub: 'Comparte lo básico. Te responderemos con preguntas o una primera propuesta en [DATO A CONFIRMAR: plazo de respuesta].',
    requiredNote: '* Obligatorio',
    pending: '[DATO A CONFIRMAR: destino del formulario, correo o CRM (P-26)]',
    fields: {
      name: 'Nombre completo',
      email: 'Correo de trabajo',
      company: 'Empresa',
      destination: {
        label: 'Destino',
        options: [
          'Barcelona',
          'Madrid',
          'Valencia',
          'Málaga',
          'Mallorca',
          'Sevilla',
          'Bilbao',
          'Cataluña más allá de Barcelona',
          'Portugal',
          'Otro',
          'Necesito recomendaciones',
        ],
      },
      participants: 'Número de participantes',
      dates: { label: 'Fechas aproximadas', help: 'Un mes o un rango aproximado es suficiente.' },
      role: {
        label: 'Soy…',
        options: ['Agencia internacional', 'Incentive house', 'Planificador corporativo', 'Asociación', 'Otro'],
      },
      programme: {
        label: 'Tipo de programa',
        options: ['Incentivo', 'Reunión o congreso', 'Team building', 'Evento especial', 'No lo sé'],
      },
      budget: {
        label: 'Rango de presupuesto',
        help: 'Por persona o total, lo que tengas. Nos ayuda a proponerte las opciones adecuadas.',
        ranges: '[DATO A CONFIRMAR: rangos de presupuesto]',
      },
      phone: 'Teléfono o WhatsApp',
      message: 'Cuéntanos más',
      attachment: {
        label: 'Adjuntar un brief (PDF o DOC)',
        help: 'Opcional. Tratamos tu brief con confidencialidad.',
      },
    },
    consent: {
      text: 'Acepto que CUTT/events use mis datos para responder a esta solicitud.',
      privacy: { label: 'Política de privacidad', href: href.privacy },
    },
    button: 'Enviar mi brief',
    success:
      'Gracias, {name}. Hemos recibido tu brief. [DATO A CONFIRMAR: nombre de quien responde] te escribirá a {email} en [DATO A CONFIRMAR: plazo de respuesta]. ¿Necesitas hablar antes? Escríbenos por WhatsApp al [DATO A CONFIRMAR: nº WhatsApp Business].',
    error: 'Algo ha fallado y no hemos podido enviar tu brief. Inténtalo de nuevo o escríbenos a hola@cutt.events.',
    alternatives: { email: '¿Prefieres escribir?', call: 'Llama al', whatsapp: 'WhatsApp' },
  },
  footer: {
    tagline: 'Eventos corporativos con propósito, estilo y esencia local.',
    address: '[DATO A CONFIRMAR: dirección de la oficina de Barcelona]',
    hoursLabel: 'Horario:',
    hours: '[DATO A CONFIRMAR: horario y zona horaria]',
    columns: [
      { heading: 'Servicios', items: services.map((s) => ({ label: s.title, href: s.link.href })) },
      {
        heading: 'Destinos',
        items: ['Barcelona', 'Madrid', 'Valencia', 'Málaga', 'Mallorca', 'Sevilla', 'Bilbao'],
      },
      {
        heading: 'Empresa',
        items: [
          { label: 'Nosotros', href: href.about },
          { label: 'Casos', href: href.cases },
          { label: 'Guías', href: href.resources },
          { label: 'Contacto', href: href.contact },
        ],
      },
      {
        heading: 'Legal',
        items: [
          { label: 'Política de privacidad', href: href.privacy },
          { label: 'Cookies', href: href.cookies },
          { label: 'Aviso legal', href: href.legal },
        ],
      },
    ],
    memberships: '[DATO A CONFIRMAR: logos y datos legales]',
    social: 'LinkedIn · Instagram · Facebook ([DATO A CONFIRMAR: perfiles con la marca CUTT/events actualizada])',
    legal: '© 2026 CUTT/events. [DATO A CONFIRMAR: razón social y CIF; el registro mercantil indica Cutting-edge Events S.L.]',
  },
};
