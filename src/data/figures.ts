// Figures strip of the home ("Figures"). Edit the values here; nothing else needs to change.
// Each cell: `label` (small mono caption) and `value` (the big flipping text).
export const figures = [
  { label: 'SINCE', value: '2008' },
  { label: 'EVENTS A YEAR', value: '60+' },
  { label: 'GUESTS A YEAR', value: '2,500+' },
  { label: 'CLIENT COUNTRIES', value: '12+' },
  { label: 'OF OUR CLIENTS COME BACK', value: 'OVER HALF' },
];

// Countries our clients come from (codes only, never client names).
// Spanish: same figures, numbers written the Spanish way (2.500+).
export const figuresEs = [
  { label: 'DESDE', value: '2008' },
  { label: 'EVENTOS AL AÑO', value: '60+' },
  { label: 'INVITADOS AL AÑO', value: '2.500+' },
  { label: 'PAÍSES DE CLIENTES', value: '12+' },
  { label: 'DE NUESTROS CLIENTES REPITEN', value: 'MÁS DE LA MITAD' },
];
export const figuresFor = (lang: 'en' | 'es') => (lang === 'es' ? figuresEs : figures);

export const clientCountries = ['ES', 'RO', 'SE', 'DK', 'SG', 'US', 'DE', 'UK', 'IT', 'CZ', 'HK', 'FR', 'MY'];
