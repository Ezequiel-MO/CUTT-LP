// "Behind the scenes" clips of /work/ (components/work/BehindTheScenes.astro), in this order. Files in public/videos/work/ (vertical 720x1280, H.264,
// with audio) and their posters. Title and data line are provisional (Minerva reviews them): nothing else is shown, no client and no head count.
export interface Clip {
  // Video file and poster, in public/videos/work/.
  file: string;
  poster: string;
  title: string;
  // Data line, as written: "Madrid, 2026" (a clip with no place shows only the year).
  meta: string;
  // false: not in the "Behind the scenes" strip of /work/ (the clip is kept, shown nowhere for now). Default: in the strip.
  inStrip?: boolean;
}

export const videos: Clip[] = [
  { file: 'madrid2026-bernabeu_web.mp4', poster: 'madrid2026-bernabeu_poster.jpg', title: 'Dinner set-up at the Bernabéu', meta: 'Madrid, 2026' },
  { file: 'madrid2026-special-event.mp4', poster: 'madrid2026-special-event_poster.jpg', title: 'Special event', meta: 'Madrid, 2026' },
  { file: 'milan2026-gala-dinner.mp4', poster: 'milan2026-gala-dinner_poster.jpg', title: 'Gala dinner under a glass marquee', meta: 'Milan, 2026' },
  { file: 'milan2026-boat.mp4', poster: 'milan2026-boat_poster.jpg', title: 'Boat trip', meta: 'Milan, 2026' },
  // Only on the Milan case page (titles provisional, like the rest).
  { file: 'milan2026-stage-setup.mp4', poster: 'milan2026-stage-setup_poster.jpg', title: 'Stage set-up', meta: 'Milan, 2026', inStrip: false },
  { file: 'milan2026-fair-table.mp4', poster: 'milan2026-fair-table_poster.jpg', title: 'Trade-fair style stations at the hotel', meta: 'Milan, 2026', inStrip: false },
  { file: 'bilbao2025-basque-dinner.mp4', poster: 'bilbao2025-basque-dinner_poster.jpg', title: 'Basque in Bilbao', meta: 'Bilbao, 2025' },
  { file: 'bcn2023-gateway-gala.mp4', poster: 'bcn2023-gateway-gala_poster.jpg', title: 'Gala dinner', meta: 'Barcelona, 2023' },
  { file: 'bcn2023-dinner-show.mp4', poster: 'bcn2023-dinner-show_poster.jpg', title: 'Dinner with a show', meta: 'Barcelona, 2023' },
  { file: 'teambuilding-batucada.mp4', poster: 'teambuilding-batucada_poster.jpg', title: 'Drumming team building', meta: '2023' },
];

// Spanish (Spain) text of the clips, keyed by the English title: [title, meta].
export const clipTextEs: Record<string, string> = {
  'Dinner set-up at the Bernabéu': 'Montaje de la cena en el Bernabéu',
  'Special event': 'Evento especial',
  'Gala dinner under a glass marquee': 'Cena de gala bajo una carpa de cristal',
  'Boat trip': 'Paseo en barco',
  'Stage set-up': 'Montaje del escenario',
  'Trade-fair style stations at the hotel': 'Estaciones estilo feria en el hotel',
  'Basque in Bilbao': 'Cena vasca en Bilbao',
  'Gala dinner': 'Cena de gala',
  'Dinner with a show': 'Cena con espectáculo',
  'Drumming team building': 'Team building con batucada',
};
export const clipMetaEs = (meta: string) => meta.replace('Milan', 'Milán');
