// Visual layer of /quote-buddy/client-view/ (texts of the steps are in quote-buddy-client.ts; this file only says which screenshot goes with which step).
// Screenshots: public/qb/*-annotated.png (the pink numbers in the image are the numbers of the legend under the text).
// Step numbers are the 1-15 run of quote-buddy-client.ts. Steps 11 and 12 share the budget image of step 10 and are shown under it.
// Legend labels are the labels written on the annotated screenshots (or, where the image has none, the element the number points at).
export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
  legend: string[];
  // Shown under the enlarged image (the lightbox).
  caption?: string;
}

export interface Block {
  id: string;
  title: string;
  // Indexes of the groups of quote-buddy-client.ts that make up the block.
  groups: number[];
}

export interface AgencyStep {
  title: string;
  text: string;
  shot?: Shot;
}

export interface ClientVisuals {
  indexLabel: string;
  blocks: Block[];
  // Step number -> screenshot. Steps without an entry are shown as compact cards.
  shots: Record<number, Shot>;
  // Step number -> the step whose screenshot it shares (shown in the same row, under that step).
  shares: Record<number, number>;
  agency: { eyebrow: string; title: string; tabsLabel: string; steps: AgencyStep[] };
}

const shot = (file: string, width: number, height: number, alt: string, legend: string[], caption?: string): Shot => ({ src: `/qb/qb-${file}-annotated.png`, width, height, alt, legend, caption });

export const qbClientVisuals: ClientVisuals = {
  indexLabel: 'On this page',
  blocks: [
    { id: 'get-in', title: 'Get in', groups: [0] },
    { id: 'explore', title: 'Explore', groups: [1] },
    { id: 'decide', title: 'Decide', groups: [2, 3] },
    { id: 'make-it-yours', title: 'Make it yours', groups: [4] },
  ],
  shots: {
    1: shot('client-portal-login', 1655, 714, 'Client portal sign-in screen with the email, password and Sign in button marked 1, 2 and 3', ['Email', 'Password', 'Sign in'], 'Client portal sign-in (example)'),
    2: shot('overview', 1833, 731, 'The "At a glance" overview: side menu marked 1, "+N" more-options badges marked 2 and one column per day marked 3', ['Side menu', '+N = more options', 'One column per day']),
    3: shot('options-dropdown', 1842, 780, 'A list of lunch options opened over the overview, with the options list marked 1, "Click to view details" marked 2 and the alternatives marked 3', ['Options list', 'Open details', 'Alternatives']),
    5: shot('proposal-detail', 1165, 807, 'A proposal in detail: photo gallery marked 1, "Show on map" marked 2, copy-text button marked 3 and other options marked 4', ['Photo gallery', 'Map', 'Copy text', 'Other options']),
    8: shot('destination', 1834, 804, 'The Destination page for Madrid: the Destination tab marked 1 and the four section tabs of the city page marked 2', ['Destination tab', 'Overview · Key facts · Event details · Gallery']),
    10: shot('budget', 1812, 717, 'The interactive budget: the locked-prices notice marked 1, Download Excel marked 2, the services you can tick marked 3 and the estimated total in the side menu marked 4', ['Prices locked', 'Download Excel', 'Tick your services', 'Estimated total']),
    13: shot('proposal-end', 1497, 676, 'End of the proposal: the project manager\'s contact box marked 1, "Present it as your own" marked 2 and the Build presentation button marked 3', ['Ask us anything', 'Present it as your own', 'Build presentation']),
    14: shot('reading-options', 325, 667, 'Reading options panel with font size marked 1, line spacing 2, letter spacing 3 and font style 4', ['Font size', 'Line spacing', 'Letter spacing', 'Font style'], 'Reading options (example)'),
  },
  shares: { 11: 10, 12: 10 },
  agency: {
    eyebrow: 'Are you an agency?',
    title: 'Present it as your own',
    tabsLabel: 'The four steps',
    steps: [
      {
        title: 'Your branding',
        text: 'You add your logo and colours.',
        shot: shot('build-presentation-branding', 1147, 781, 'Branding step of the presentation builder: the four steps marked 1, the company logo marked 2 and the primary and secondary colours marked 3', ['The four steps', 'Company logo', 'Your colours']),
      },
      { title: 'Choose the content', text: 'You choose what to include.' },
      { title: 'Adjust concepts and prices', text: 'You adjust concepts and prices.' },
      {
        title: 'Preview and export',
        text: 'You export a PDF under your own name.',
        shot: shot('build-presentation-export', 1266, 754, 'Export step of the presentation builder: Edit Prices & Add Items marked 1, the PDF format marked 2 and the export button marked 3', ['Edit prices & add items', 'PDF format', 'Export']),
      },
    ],
  },
};

export const qbClientVisualsEs: ClientVisuals = {
  indexLabel: 'En esta página',
  blocks: [
    { id: 'entra', title: 'Entra', groups: [0] },
    { id: 'explora', title: 'Explora', groups: [1] },
    { id: 'decide', title: 'Decide', groups: [2, 3] },
    { id: 'hazla-tuya', title: 'Hazla tuya', groups: [4] },
  ],
  shots: {
    1: shot('client-portal-login', 1655, 714, 'Pantalla de inicio de sesión del portal de cliente, con el correo, la contraseña y el botón de entrar marcados 1, 2 y 3', ['Correo', 'Contraseña', 'Entrar'], 'Inicio de sesión del portal de cliente (ejemplo)'),
    2: shot('overview', 1833, 731, 'La vista general "De un vistazo": menú lateral marcado 1, indicadores "+N" de más opciones marcados 2 y una columna por día marcada 3', ['Menú lateral', '+N = más opciones', 'Una columna por día']),
    3: shot('options-dropdown', 1842, 780, 'Lista de opciones de almuerzo abierta sobre la vista general, con la lista de opciones marcada 1, "Click to view details" marcado 2 y las alternativas marcadas 3', ['Lista de opciones', 'Abrir detalles', 'Alternativas']),
    5: shot('proposal-detail', 1165, 807, 'Una propuesta al detalle: galería de fotos marcada 1, "Show on map" marcado 2, botón de copiar texto marcado 3 y otras opciones marcadas 4', ['Galería de fotos', 'Mapa', 'Copiar texto', 'Otras opciones']),
    8: shot('destination', 1834, 804, 'La página de destino de Madrid: la pestaña Destination marcada 1 y las cuatro pestañas de secciones de la ciudad marcadas 2', ['Pestaña Destino', 'Visión general · Datos clave · Evento · Galería']),
    10: shot('budget', 1812, 717, 'El presupuesto interactivo: el aviso de precios bloqueados marcado 1, Download Excel marcado 2, los servicios que puedes marcar marcados 3 y el total estimado del menú lateral marcado 4', ['Precios bloqueados', 'Descargar Excel', 'Marca tus servicios', 'Total estimado']),
    13: shot('proposal-end', 1497, 676, 'Final de la propuesta: el cuadro de contacto de tu project manager marcado 1, "Present it as your own" marcado 2 y el botón Build presentation marcado 3', ['Pregúntanos lo que quieras', 'Preséntala como tuya', 'Crear presentación']),
    14: shot('reading-options', 325, 667, 'Panel de opciones de lectura con el tamaño de letra marcado 1, el espaciado entre líneas 2, el espaciado entre letras 3 y el estilo de tipografía 4', ['Tamaño de letra', 'Espaciado entre líneas', 'Espaciado entre letras', 'Estilo de tipografía'], 'Opciones de lectura (ejemplo)'),
  },
  shares: { 11: 10, 12: 10 },
  agency: {
    eyebrow: '¿Eres una agencia?',
    title: 'Preséntala como tuya',
    tabsLabel: 'Los cuatro pasos',
    steps: [
      {
        title: 'Tu marca',
        text: 'Añades tu logo y tus colores.',
        shot: shot('build-presentation-branding', 1147, 781, 'Paso de marca del creador de presentaciones: los cuatro pasos marcados 1, el logo de la empresa marcado 2 y los colores principal y secundario marcados 3', ['Los cuatro pasos', 'Logo de la empresa', 'Tus colores']),
      },
      { title: 'Elige el contenido', text: 'Eliges qué incluir.' },
      { title: 'Ajusta conceptos y precios', text: 'Ajustas conceptos y precios.' },
      {
        title: 'Vista previa y exportación',
        text: 'Exportas un PDF con tu propio nombre.',
        shot: shot('build-presentation-export', 1266, 754, 'Paso de exportación del creador de presentaciones: Edit Prices & Add Items marcado 1, el formato PDF marcado 2 y el botón de exportar marcado 3', ['Editar precios y añadir conceptos', 'Formato PDF', 'Exportar']),
      },
    ],
  },
};

export const qbClientVisualsFor = (lang: 'en' | 'es') => (lang === 'es' ? qbClientVisualsEs : qbClientVisuals);
