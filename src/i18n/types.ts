// Shape of the landing copy. en.ts and es.ts must both satisfy it, so a
// section added in one language cannot be forgotten in the other.
// Texts may contain "[DATO A CONFIRMAR: …]" placeholders: facts the owner
// still has to supply. <Txt> highlights them on the page.

export type Lang = 'en' | 'es';

export interface Link {
  label: string;
  href: string;
}

export interface TitledText {
  title: string;
  body: string;
}

export interface LandingCopy {
  lang: Lang;
  meta: {
    title: string;
    description: string;
  };
  header: {
    nav: Link[];
    cta: Link;
    languageLabel: string;
  };
  hero: {
    h1: string;
    sub: string;
    primary: Link;
    secondary: Link;
    micro: string;
  };
  proof: { figure: string; label: string }[];
  audience: {
    h2: string;
    intro: string;
    cards: TitledText[];
    link: Link;
  };
  services: {
    h2: string;
    items: (TitledText & { link: Link })[];
  };
  destinations: {
    h2: string;
    intro: string;
    spainLabel: string;
    spain: string[];
    catalonia: TitledText;
    beyondLabel: string;
    beyond: string[];
    stat: { text: string; source: Link; check: string };
    cta: Link;
  };
  why: {
    h2: string;
    pillars: TitledText[];
    line: string;
  };
  process: {
    h2: string;
    steps: TitledText[];
    cta: Link;
  };
  work: {
    h2: string;
    intro: string;
    cases: TitledText[];
    link: Link;
  };
  trust: {
    h2: string;
    testimonial: { quote: string; author: string };
    items: { label: string; value: string }[];
  };
  team: {
    h2: string;
    intro: string;
    people: { name: string; role: string; languages?: string }[];
    languagesLabel: string;
    pending: string;
    link: Link;
  };
  resources: {
    h2: string;
    intro: string;
    guides: string[];
    download: string;
  };
  faq: {
    h2: string;
    items: { q: string; a: string }[];
  };
  brief: {
    h2: string;
    sub: string;
    requiredNote: string;
    // Shown until the form has somewhere to send to.
    pending: string;
    fields: {
      name: string;
      email: string;
      company: string;
      destination: { label: string; options: string[] };
      participants: string;
      dates: { label: string; help: string };
      role: { label: string; options: string[] };
      programme: { label: string; options: string[] };
      budget: { label: string; help: string; ranges: string };
      phone: string;
      message: string;
      attachment: { label: string; help: string };
    };
    consent: { text: string; privacy: Link };
    button: string;
    // Used once the form has somewhere to send to (pending: P-26).
    // {name} and {email} are filled in with the sender's details.
    success: string;
    error: string;
    alternatives: { email: string; call: string; whatsapp: string };
  };
  footer: {
    tagline: string;
    address: string;
    hoursLabel: string;
    hours: string;
    columns: { heading: string; items: (Link | string)[] }[];
    memberships: string;
    social: string;
    legal: string;
  };
}
