// "What it affects" of an event of the city calendar (components/destination/DestinationCalendar.astro), by event type and intensity.
// An event with its own `affects` list in the city file uses that one; otherwise it inherits the template of its type (and intensity).
// Types: congress = trade fairs and congresses at Fira / CCIB (no street closures); music = music festivals. City festivities (street closures)
// are different in every city: each one carries its own `affects` list in the city file.
export type EventType = 'congress' | 'music' | 'festival';
export type Intensity = 'Very high' | 'High' | 'Medium' | 'Low';

const congress: Record<Intensity, string[]> = {
  'Very high': ['Limited hotel availability', 'Limited restaurant availability', 'Higher prices for rooms and menus', 'Many more people on the streets', 'Far fewer taxis available'],
  High: ['Limited hotel availability', 'Limited restaurant availability', 'Higher prices for rooms and menus', 'Many more people on the streets', 'Far fewer taxis available'],
  Medium: ['Reduced hotel availability', 'Busier restaurants', 'Prices for rooms and menus can rise', 'More people on the streets', 'Fewer taxis available'],
  Low: ['Slightly reduced hotel availability', 'Slightly higher prices in some hotels and restaurants'],
};
const music = ['Reduced hotel availability near the venue', 'Higher prices for rooms', 'Busy transport in the evening', 'Fewer taxis available'];

const congressEs: Record<Intensity, string[]> = {
  'Very high': ['Disponibilidad hotelera limitada', 'Disponibilidad limitada en restaurantes', 'Precios más altos de habitaciones y menús', 'Mucha más gente en la calle', 'Muchos menos taxis disponibles'],
  High: ['Disponibilidad hotelera limitada', 'Disponibilidad limitada en restaurantes', 'Precios más altos de habitaciones y menús', 'Mucha más gente en la calle', 'Muchos menos taxis disponibles'],
  Medium: ['Disponibilidad hotelera reducida', 'Restaurantes más concurridos', 'Los precios de habitaciones y menús pueden subir', 'Más gente en la calle', 'Menos taxis disponibles'],
  Low: ['Disponibilidad hotelera ligeramente reducida', 'Precios ligeramente más altos en algunos hoteles y restaurantes'],
};
const musicEs = ['Disponibilidad hotelera reducida cerca del recinto', 'Precios de habitaciones más altos', 'Transporte concurrido por la tarde', 'Menos taxis disponibles'];

// A congress with no intensity yet uses the "Medium" list (so the field is never empty); set `intensity` in the city file to change it.
export function affectsFor(e: { type?: EventType; intensity?: Intensity; affects?: string[] }, lang: 'en' | 'es' = 'en'): string[] {
  if (e.affects?.length) return e.affects;
  if (e.type === 'congress') return (lang === 'es' ? congressEs : congress)[e.intensity ?? 'Medium'];
  if (e.type === 'music') return lang === 'es' ? musicEs : music;
  return [];
}
