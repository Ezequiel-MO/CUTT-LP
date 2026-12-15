// Client testimonials. Edit the texts here; no page needs to change.
// The quotes are literal and stay in English on every page (also on /es/). Only the signature has an English and a Spanish version.
// Anonymous on purpose: no client, agency, person or destination names (except "Cristina" inside T1, who is part of our team),
// and no dates, cities or group sizes that could identify an event. Do not add any.
export interface Testimonial {
  id: string;
  quote: string;
  by: { en: string; es: string };
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      "Another well-executed trip for our clients. They returned happy and we've only heard positive things. As usual, it has been a pleasure working with you. I am especially grateful that Cristina spent a whole day with us during the study visits.",
    by: { en: 'Senior Project Manager, incentive agency, Sweden', es: 'Senior Project Manager, agencia de incentivos, Suecia' },
  },
  {
    id: 't2',
    quote: "We have great faith in your recommendations, knowing that after so many collaborations you know exactly what we're looking for.",
    by: { en: 'Executive Assistant, Nordic multinational', es: 'Asistencia de dirección, multinacional nórdica' },
  },
  {
    id: 't3',
    quote: "We've received so much praise for the organisation of the Summit, and a huge part of that praise should go to you and your crew.",
    by: { en: 'Corporate events team, Nordic multinational', es: 'Equipo de eventos corporativos, multinacional nórdica' },
  },
  {
    id: 't4',
    quote: 'Thank you for always being calm while handling all the different transfers. Appreciate the hard work and the flexibility with all the changes!',
    by: { en: 'Event manager, incentive agency, Singapore', es: 'Responsable de eventos, agencia de incentivos, Singapur' },
  },
  {
    id: 't5',
    quote: "Thank you so much for the workshop! You have been great support to the event and it's really nice working with you.",
    by: { en: 'Incentive agency, Singapore, repeat client', es: 'Agencia de incentivos, Singapur, cliente recurrente' },
  },
];

// Which quotes go where. Each quote appears on one page only.
export const homeTestimonials = ['t1', 't2', 't4'];
export const agenciesTestimonials = ['t5', 't3'];
