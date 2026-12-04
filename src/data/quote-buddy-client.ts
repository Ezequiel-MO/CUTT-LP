// Texts of /quote-buddy/client-view/ (title, meta description, H1 and FAQ are in src/content/pages/quote-buddy/client-view.md and its es/ twin).
// The 15 steps are numbered in one run across the five groups. Screenshots, legends and blocks of the page are in quote-buddy-client-visuals.ts.
export interface ClientStep {
  title: string;
  text: string;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
}
export interface ClientGroup {
  title: string;
  steps: ClientStep[];
}

export const qbClient = {
  heroEyebrow: 'QUOTE/BUDDY · CLIENT VIEW',
  crumb: 'Client view',
  subtitle: 'A private space where you see your programme, compare options, build your budget and talk to your project manager.',
  intro: 'Every project we send you has its own private portal. This guide shows how it works, step by step, so you can get the most out of your proposal.',
  groups: [
    {
      title: 'Get in',
      steps: [
        {
          title: 'Sign in',
          text: 'Use the email address registered with your project and your password. For your security, the session closes when you close your browser.',
        },
        {
          title: 'Start with the overview',
          text: 'The first thing you see is "At a glance": your whole programme on one page, with the days across the top and the time slots down the side. Each day shows what we propose for the morning, lunch, afternoon, dinner and evening.',
        },
      ],
    },
    {
      title: 'Explore the proposal',
      steps: [
        { title: 'Compare the options', text: 'Where we offer several options, you will see a number next to the name, for example +2. Hover over it to see the alternatives, and click one to jump to its full presentation, with photos and description.' },
        { title: 'Move around with the side menu', text: 'The menu on the left lets you move through the proposal easily: the overview, each day of the programme, the budget and the presentation builder. The number next to each day shows how many proposals it includes.' },
        { title: 'See each proposal in detail', text: 'For every moment of the programme, we show our recommended option first, large, with its photo gallery, a description and its location on the map. Click on the photos to enlarge them, and on "Continue reading" to see the full description.' },
        { title: 'Browse the other options', text: 'Below our main recommendation, you will find the other options we propose for the same moment, each with its own photos, description and map. Compare them and tell us which one you prefer.' },
        { title: 'Copy what you need', text: 'Each description has a copy button, so you can take the text into your own presentation or email.' },
        { title: 'Discover the destination', text: 'The "Destination" tab in the top bar presents the city where your event will take place: an overview, key facts, event details and a photo gallery.' },
        { title: 'Get to know us', text: 'The "About Us" tab introduces our team and our company, so you know who is behind your programme.' },
      ],
    },
    {
      title: 'Decide',
      steps: [
        { title: 'Build your own budget', text: 'The budget is interactive. Tick or untick services and choose between options: only the option you tick in each group is added to the total, and the total follows every choice. Each day shows its own subtotal, and the estimated total and the price per person are always visible in the side menu. The total is an estimate based on your selected options. Final pricing may vary depending on availability and specific requirements.' },
        { title: 'Final prices', text: 'Once the quote is finalised, prices are locked. You can still switch between options and tick services on or off, and the total updates at the locked prices. If we are working on a new version, the amounts shown are always those of the last version we sent you.' },
        { title: 'Download the spreadsheet', text: 'If you prefer a spreadsheet, use "Download Excel". We recommend the interactive budget, because it updates as you decide.' },
      ],
    },
    {
      title: 'Talk to us',
      steps: [
        { title: 'Ask before you decide', text: 'At the end of the proposal you will find your project manager\'s details, with two buttons: ask a question in the chat, or send an email. The chat button at the bottom right is always there: it connects you with your project manager when they are online. Otherwise, an assistant can answer some of your questions, although its answers are limited.' },
      ],
    },
    {
      title: 'Read it your way',
      steps: [
        {
          title: 'Adjust the reading options',
          text: 'The "Reading" button in the top bar is always available. Use it to adjust the font size, the line and letter spacing and the font style, so the proposal is comfortable to read on any screen.',
        },
        { title: 'Light or dark', text: 'The whole presentation can also be viewed in dark mode, so you can choose the look that is most comfortable for your eyes.' },
      ],
    },
  ] as ClientGroup[],
  agencies: {
    title: 'Are you an agency?',
    text: 'Present the proposal as your own: turn it into a PDF presentation for your own client, under your own name.',
    link: 'See how it works for agencies',
  },
  cta: 'Ready to see it in your next project?',
};

export const qbClientEs: typeof qbClient = {
  heroEyebrow: 'QUOTE/BUDDY · VISTA DE CLIENTE',
  crumb: 'Vista de cliente',
  subtitle: 'Un espacio privado donde ves tu programa, comparas opciones, construyes tu presupuesto y hablas con tu project manager.',
  intro: 'Cada proyecto que te enviamos tiene su propio portal privado. Esta guía te explica cómo funciona, paso a paso, para que saques el máximo partido a tu propuesta.',
  groups: [
    {
      title: 'Entra',
      steps: [
        {
          title: 'Inicia sesión',
          text: 'Usa el correo electrónico registrado en tu proyecto y tu contraseña. Por tu seguridad, la sesión se cierra al cerrar el navegador.',
        },
        {
          title: 'Empieza por la vista general',
          text: 'Lo primero que ves es "De un vistazo": todo tu programa en una sola página, con los días en la parte superior y las franjas horarias a un lado. Cada día muestra lo que proponemos para la mañana, el almuerzo, la tarde, la cena y la noche.',
        },
      ],
    },
    {
      title: 'Explora la propuesta',
      steps: [
        { title: 'Compara las opciones', text: 'Cuando ofrecemos varias opciones, verás un número junto al nombre, por ejemplo +2. Pasa el ratón por encima para ver las alternativas y haz clic en una para ir a su presentación completa, con fotos y descripción.' },
        { title: 'Muévete con el menú lateral', text: 'El menú de la izquierda te permite recorrer la propuesta con facilidad: la vista general, cada día del programa, el presupuesto y el creador de presentaciones. El número junto a cada día indica cuántas propuestas incluye.' },
        { title: 'Consulta cada propuesta al detalle', text: 'Para cada momento del programa, mostramos primero nuestra opción recomendada, en grande, con su galería de fotos, una descripción y su ubicación en el mapa. Haz clic en las fotos para ampliarlas y en "Seguir leyendo" para ver la descripción completa.' },
        { title: 'Revisa las demás opciones', text: 'Debajo de nuestra recomendación principal encontrarás las otras opciones que proponemos para el mismo momento, cada una con sus fotos, su descripción y su mapa. Compáralas y dinos cuál prefieres.' },
        { title: 'Copia lo que necesites', text: 'Cada descripción tiene un botón de copiar, para que puedas llevar el texto a tu propia presentación o a un correo.' },
        { title: 'Descubre el destino', text: 'La pestaña "Destino" de la barra superior presenta la ciudad donde se celebrará tu evento: una visión general, datos clave, detalles del evento y una galería de fotos.' },
        { title: 'Conócenos', text: 'La pestaña "Sobre nosotros" presenta a nuestro equipo y a nuestra empresa, para que sepas quién está detrás de tu programa.' },
      ],
    },
    {
      title: 'Decide',
      steps: [
        { title: 'Construye tu propio presupuesto', text: 'El presupuesto es interactivo. Marca o desmarca servicios y elige entre opciones: solo la opción que marques en cada grupo se suma al total, y el total sigue cada elección. Cada día muestra su propio subtotal, y el total estimado y el precio por persona están siempre visibles en el menú lateral. El total es una estimación basada en las opciones que has seleccionado. El precio final puede variar según la disponibilidad y los requisitos concretos.' },
        { title: 'Precios finales', text: 'Cuando el presupuesto queda cerrado, los precios se bloquean. Puedes seguir cambiando de opción y marcando o desmarcando servicios, y el total se actualiza con los precios bloqueados. Si estamos trabajando en una nueva versión, los importes que ves son siempre los de la última versión que te enviamos.' },
        { title: 'Descarga la hoja de cálculo', text: 'Si prefieres una hoja de cálculo, usa "Descargar Excel". Recomendamos el presupuesto interactivo, porque se actualiza a medida que decides.' },
      ],
    },
    {
      title: 'Habla con nosotros',
      steps: [
        { title: 'Pregunta antes de decidir', text: 'Al final de la propuesta encontrarás los datos de tu project manager, con dos botones: hacer una pregunta en el chat o enviar un correo. El botón de chat de la esquina inferior derecha está siempre disponible: te conecta con tu project manager cuando está en línea. Si no, un asistente puede responder a algunas de tus preguntas, aunque sus respuestas son limitadas.' },
      ],
    },
    {
      title: 'Léela a tu manera',
      steps: [
        {
          title: 'Ajusta las opciones de lectura',
          text: 'El botón "Lectura" de la barra superior está siempre disponible. Úsalo para ajustar el tamaño de letra, el espaciado entre líneas y letras y el estilo de la tipografía, para que la propuesta sea cómoda de leer en cualquier pantalla.',
        },
        { title: 'Claro u oscuro', text: 'Toda la presentación también puede verse en modo oscuro, para que elijas el aspecto más cómodo para tus ojos.' },
      ],
    },
  ],
  agencies: {
    title: '¿Eres una agencia?',
    text: 'Presenta la propuesta como propia: conviértela en una presentación en PDF para tu propio cliente, con tu nombre.',
    link: 'Descubre cómo funciona para agencias',
  },
  cta: '¿Listo para verlo en tu próximo proyecto?',
};

export const qbClientFor = (lang: 'en' | 'es') => (lang === 'es' ? qbClientEs : qbClient);
