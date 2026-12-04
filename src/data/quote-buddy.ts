// Texts of /quote-buddy/ (the page's title, description, H1 and FAQ are in src/content/pages/quote-buddy.md). Edit them here.
export const quoteBuddy = {
  heroEyebrow: 'OUR TECHNOLOGY',
  whatItIs: {
    title: 'What it is',
    text: 'QUOTE/buddy is the quoting and project management system created and maintained by Ezequiel, our co-founder. Every programme we design lives in it: the itinerary, the suppliers, the itemised budget, the payment schedule and the invoices.',
  },
  uses: { title: "What we use it for", text: "We use QUOTE/buddy for the whole life of a project: designing the programme, consulting our suppliers, building the itemised quote, sending the proposal, collecting payments and invoicing." },
  helps: { title: "How it helps us", text: "Everything is in one place, so the quote you approve is the same one our team runs on site and invoices from. The whole team works on the same project at the same time, and every change is visible straight away." },
  client: { title: "What you get as a client", text: "Every proposal comes with a private portal where you read the programme, compare options, build your own budget and talk to your project manager.", button: "See the client view", image: { src: '/qb/qb-overview.png', alt: "Proposal overview in the client portal", caption: "The proposal overview (example)", width: 1833, height: 731 } },
  // The agency view page (/quote-buddy/agency-view/) does not exist yet: the secondary link goes to /for-agencies/.
  agencyHelp: { title: "How it can help other agencies", text: "Agencies can turn our proposals into their own. In four steps, you add your logo and colours, choose what to include, adjust concepts and prices, and export a PDF under your own name. We can also prepare the complete quote for your end client, in your language, with your logo and the margin you apply.", closing: "Want proposals like this for your own agency?", button: "Talk to us", link: "See how we work with agencies" },
  viewLink: 'See how our team builds your proposal',
  doesTitle: 'What it does for you',
  does: [
    { title: 'Itemised quotes', body: 'Every service is listed and priced, so you can see exactly what your programme includes.' },
    { title: 'Your language, logo and margin', body: 'We can prepare the quote for your end client in the language you need, with your logo and the margin you apply.' },
    { title: 'One source of truth', body: 'The quote you approve is the same one our team runs on site and invoices from, so nothing gets lost between sales and operations.' },
    { title: 'Clear payments', body: 'Payment schedules and invoices come from the same quote, so you always know what is due and when.' },
  ],
  stepsTitle: 'How a quote is built',
  steps: [
    { title: 'Brief', body: 'You tell us dates, group size, city and goal.' },
    { title: 'Programme', body: 'We design the programme and consult our suppliers.' },
    { title: 'Quote', body: 'We prepare an itemised quote in the format you need.' },
    { title: 'Confirmation', body: 'Once approved, the same quote drives the payments, the on-site delivery and the invoicing.' },
  ],
  cta: 'Ready to see how it works in your next project?',
};

// Versión en español (/es/quote-buddy/). Los títulos, la descripción, el H1 y las FAQ están en src/content/pages/es/quote-buddy.md.
export const quoteBuddyEs: typeof quoteBuddy = {
  heroEyebrow: 'NUESTRA TECNOLOGÍA',
  whatItIs: {
    title: 'Qué es',
    text: 'QUOTE/buddy es el sistema de presupuestos y gestión de proyectos creado y mantenido por Ezequiel, nuestro cofundador. En él vive cada programa que diseñamos: el itinerario, los proveedores, el presupuesto desglosado, el calendario de pagos y las facturas.',
  },
  uses: { title: "Para qué lo usamos", text: "Usamos QUOTE/buddy durante toda la vida de un proyecto: diseñar el programa, consultar a nuestros proveedores, preparar el presupuesto desglosado, enviar la propuesta, cobrar los pagos y facturar." },
  helps: { title: "Cómo nos ayuda", text: "Todo está en un mismo lugar, así que el presupuesto que apruebas es el mismo con el que trabaja nuestro equipo en destino y desde el que facturamos. Todo el equipo trabaja a la vez en el mismo proyecto y cada cambio se ve al instante." },
  client: { title: "Qué obtienes como cliente", text: "Cada propuesta incluye un portal privado donde lees el programa, comparas opciones, construyes tu propio presupuesto y hablas con tu project manager.", button: "Descubre la vista de cliente", image: { src: '/qb/qb-overview.png', alt: "Vista general de la propuesta en el portal de cliente", caption: "La vista general de la propuesta (ejemplo)", width: 1833, height: 731 } },
  // The agency view page (/quote-buddy/agency-view/) does not exist yet: the secondary link goes to /for-agencies/.
  agencyHelp: { title: "Cómo puede ayudar a otras agencias", text: "Las agencias pueden convertir nuestras propuestas en las suyas. En cuatro pasos, añades tu logo y tus colores, eliges qué incluir, ajustas conceptos y precios, y exportas un PDF con tu propio nombre. También podemos preparar el presupuesto completo para tu cliente final, en tu idioma, con tu logo y el margen que apliques.", closing: "¿Quieres propuestas como esta para tu propia agencia?", button: "Habla con nosotros", link: "Descubre cómo trabajamos con agencias" },
  viewLink: 'Descubre cómo construye nuestro equipo tu propuesta',
  doesTitle: 'Qué hace por ti',
  does: [
    { title: 'Presupuestos desglosados', body: 'Cada servicio está detallado y con su precio, para que veas exactamente qué incluye tu programa.' },
    { title: 'Tu idioma, tu logo y tu margen', body: 'Podemos preparar el presupuesto para tu cliente final en el idioma que necesites, con tu logo y el margen que apliques.' },
    { title: 'Una única fuente de verdad', body: 'El presupuesto que apruebas es el mismo con el que trabaja nuestro equipo en destino y desde el que facturamos, así que nada se pierde entre ventas y operaciones.' },
    { title: 'Pagos claros', body: 'Los calendarios de pago y las facturas salen del mismo presupuesto, así que siempre sabes qué toca pagar y cuándo.' },
  ],
  stepsTitle: 'Cómo se construye un presupuesto',
  steps: [
    { title: 'Brief', body: 'Nos cuentas fechas, tamaño del grupo, ciudad y objetivo.' },
    { title: 'Programa', body: 'Diseñamos el programa y consultamos a nuestros proveedores.' },
    { title: 'Presupuesto', body: 'Preparamos un presupuesto desglosado en el formato que necesites.' },
    { title: 'Confirmación', body: 'Una vez aprobado, ese mismo presupuesto guía los pagos, la ejecución en destino y la facturación.' },
  ],
  cta: '¿Listo para ver cómo funciona en tu próximo proyecto?',
};

export const quoteBuddyFor = (lang: 'en' | 'es') => (lang === 'es' ? quoteBuddyEs : quoteBuddy);
