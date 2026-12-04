// Shape of the landing copy. en.ts and es.ts must both satisfy it, so a
// section added in one language cannot be forgotten in the other.
// Texts may contain "[DATO A CONFIRMAR: …]" placeholders: facts the owner
// still has to supply. <Txt> highlights them on the page.

export type Lang = 'en' | 'es';

export interface Link {
  label: string;
  href: string;
}

// A menu entry; with `children` it opens a submenu (a hover dropdown on desktop, an accordion on a phone).
export interface NavLink extends Link {
  children?: Link[];
}

export interface TitledText {
  title: string;
  body: string;
}

export type PhotoSlug = 'barcelona' | 'madrid' | 'valencia' | 'bilbao' | 'sant-benet' | 'penedes';

export interface LandingCopy {
  lang: Lang;
  meta: {
    title: string;
    description: string;
  };
  header: {
    nav: NavLink[];
    cta: Link;
    // First row of a submenu in the phone menu, linking to the section's own page: "Overview".
    overview: string;
    languageLabel: string;
    menuLabel: string;
    navLabel: string;
  };
  hero: {
    h1: string;
    // The line set directly under the H1.
    support: string;
    sub: string;
    // Experience line under the lead: a display figure plus its plain-sentence label.
    experience: { figure: string; label: string };
    // Reserved frame for a video or image. Shows the marker until the asset exists.
    media: { label: string };
    primary: Link;
    secondary: Link;
    micro: string;
  };
  // The castells hero from the prototype. When present, the landing shows it instead of the departures-board hero
  // above (which stays in Hero.astro); the board and the boarding pass below then do not appear.
  heroCastells?: {
    eyebrow: string;
    // First headline line; `accent` is the italic line under it.
    h1: string;
    accent: string;
    subtitle: string;
    destinations: string[];
    primary: Link;
    secondary: Link;
    scrollLabel: string;
    // Quiet legal line at the left of the bottom band.
    legal: { copyright: string; links: Link[] };
  };
  // The sample departures board in the hero. Rows are illustrative.
  board: {
    label: string;
    // Row control verb: "Choose" / "Elegir".
    choose: string;
    columns: { time: string; destination: string; programme: string; group: string; remark: string; status: string };
    rows: {
      time: string;
      // Display name.
      destination: string;
      // Equals one of brief.fields.destination.options in the same locale.
      option: string;
      programme: string;
      group: string;
      remark: string;
      status: 'on-time' | 'now';
      statusLabel: string;
    }[];
  };
  // The boarding pass under the board. `value` is the empty-state text; only "where" changes. The CTA is hero.primary.
  pass: {
    label: string;
    segments: Record<'who' | 'where' | 'when' | 'count', { label: string; value: string }>;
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
    // The section is a summary: this links to the full page.
    more?: Link;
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
    // The section is a summary: this links to the full page.
    more?: Link;
  };
  why: {
    h2: string;
    pillars: TitledText[];
    // Board code printed before each pillar number: "Gate" / "Puerta".
    code: string;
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
    caption: string;
    columns: { date: string; place: string; event: string; status: string };
    // Case title split into parts (event / place / date); place and date are absent on a placeholder row.
    cases: { event: string; place?: string; date?: string; body: string }[];
    departed: string;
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
    caption: string;
    columns: { name: string; role: string; languages: string };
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
    // Text marks on each summary: shown while closed / while open.
    show: string;
    hide: string;
  };
  // Place photographs. `place` is the caption (the place only); `alt` says what is visible. `credit` is the label of the credit line: "Photo" / "Foto".
  photos: {
    credit: string;
    items: Record<PhotoSlug, { place: string; alt: string }>;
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
    languageLabel: string;
    tagline: string;
    address: string;
    // Contact row: the small caps label of each block, the hours text, the note under WhatsApp and the top-right button.
    labels: { visit: string; call: string; email: string; whatsapp: string; hours: string; follow: string };
    // Link text of the WhatsApp block (no number: the phone above is the same one).
    chat: string;
    hours: string;
    urgent: string;
    cta: Link;
    // The last column is "Legal": its links go in the bottom strip, not in a column.
    columns: { heading: string; items: (Link | string)[] }[];
    memberships: string;
    legal: string;
  };
}
