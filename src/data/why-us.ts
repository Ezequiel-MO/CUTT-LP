// "Why CUTT/events": the six reasons shown on the programme pages. Data only; the layout is components/page/WhyUs.astro.
// `icon` names one of the simple icons drawn in WhyUs.astro.
export type WhyUsIcon = 'local' | 'software' | 'app' | 'team' | 'planb' | 'suppliers';

export interface WhyUsItem {
  icon: WhyUsIcon;
  title: string;
  body: string;
}

export const whyUs: WhyUsItem[] = [
  {
    icon: 'local',
    title: 'Deep local experience.',
    body: 'We know our destinations inside out: the venues, the people and the details that make a programme feel local, not generic.',
  },
  {
    icon: 'software',
    title: 'Our own software, built for events.',
    body: 'We created our own tools to design experiences and keep every detail under control at every moment, from quotation to operation.',
  },
  {
    icon: 'app',
    title: 'An app for site inspections.',
    body: 'Our team takes notes and shares photos on the spot during venue visits, so what we see is what we plan.',
  },
  {
    icon: 'team',
    title: 'A dedicated team, 24/7.',
    body: 'The same people look after your programme from the first call to the last transfer, and they are available around the clock during the operation.',
  },
  {
    icon: 'planb',
    title: 'A Plan B, always.',
    body: 'Weather, delays, last-minute changes: every key moment has an alternative already thought through.',
  },
  {
    icon: 'suppliers',
    title: 'Suppliers we trust.',
    body: 'Venues, caterers, guides and transport we know and have worked with, so you get reliability, not surprises.',
  },
];
