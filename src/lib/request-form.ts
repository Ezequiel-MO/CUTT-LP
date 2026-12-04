// Rules of the two forms (/request-a-proposal/ and /contact/), in one place. The pages run them in the browser, the dev
// simulator (scripts/dev-form-simulator.mjs) runs them too, and public/api/send-form.php repeats them on the server
// (keep the limits and lists of both in step), so a visitor who bypasses the page cannot send bad data.
// Plain TypeScript, no dependencies.

export const programmes = ['Incentive travel', 'Meetings & congresses', 'Team building', 'Special events', 'Not sure yet'] as const;
export const contactMethods = ['Email', 'Phone', 'WhatsApp'] as const;

// The values sent to the server stay in English (public/api/send-form.php checks them); only the labels change with the page language.
type Lang = 'en' | 'es';
const programmeLabelsEs: Record<string, string> = {
  'Incentive travel': 'Viaje de incentivo',
  'Meetings & congresses': 'Reuniones y congresos',
  'Team building': 'Team building',
  'Special events': 'Cenas de gala y eventos especiales',
  'Not sure yet': 'Aún no lo sé',
};
const contactLabelsEs: Record<string, string> = { Email: 'Correo electrónico', Phone: 'Teléfono', WhatsApp: 'WhatsApp' };
export const programmeLabel = (value: string, lang: Lang) => (lang === 'es' ? programmeLabelsEs[value] ?? value : value);
export const contactLabel = (value: string, lang: Lang) => (lang === 'es' ? contactLabelsEs[value] ?? value : value);

// Error texts by language.
const MESSAGES = {
  en: {
    name: 'Enter your name.',
    company: 'Enter your company.',
    email: 'Enter your email address.',
    message: 'Write your message.',
    required: 'This field is required.',
    emailInvalid: 'Enter a valid email address, for example name@company.com.',
    phone: 'Enter a valid phone number, with the country code if it is not a Spanish number.',
    programme: 'Choose one of the programmes in the list.',
    contact: 'Choose Email, Phone or WhatsApp.',
    consent: 'Please accept the Privacy policy to continue.',
    max: (n: number) => `Please keep this to ${n} characters or fewer.`,
  },
  es: {
    name: 'Escribe tu nombre.',
    company: 'Escribe el nombre de tu empresa.',
    email: 'Escribe tu correo electrónico.',
    message: 'Escribe tu mensaje.',
    required: 'Este campo es obligatorio.',
    emailInvalid: 'Introduce un correo electrónico válido, por ejemplo nombre@empresa.com.',
    phone: 'Introduce un teléfono válido, con el prefijo del país si no es un número español.',
    programme: 'Elige uno de los programas de la lista.',
    contact: 'Elige correo electrónico, teléfono o WhatsApp.',
    consent: 'Acepta la política de privacidad para continuar.',
    max: (n: number) => `Máximo ${n} caracteres.`,
  },
} as const;

export type FormValues = Record<string, string | undefined>;
export type FormErrors = Record<string, string>;
// Kept for the older names.
export type RequestValues = FormValues;
export type RequestErrors = FormErrors;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s().-]{5,24}$/;

// Maximum characters: name 100, company 120, message 5000, everything else 200.
const LIMITS: Record<string, number> = {
  name: 100,
  company: 120,
  email: 200,
  phone: 200,
  programme: 200,
  destination: 200,
  dates: 200,
  group_size: 200,
  message: 5000,
  source: 200,
  preferred_contact: 200,
};

function check(values: FormValues, required: string[], fields: string[], lang: Lang = 'en'): FormErrors {
  const errors: FormErrors = {};
  const get = (key: string) => (values[key] ?? '').trim();
  const m = MESSAGES[lang === 'es' ? 'es' : 'en'];
  const messages: Record<string, string> = { name: m.name, company: m.company, email: m.email, message: m.message };

  for (const key of required) {
    if (!get(key)) errors[key] = messages[key] ?? m.required;
  }
  if (get('email') && !EMAIL.test(get('email'))) errors.email = m.emailInvalid;
  if (get('phone') && !PHONE.test(get('phone'))) errors.phone = m.phone;
  if (fields.includes('programme') && get('programme') && !(programmes as readonly string[]).includes(get('programme'))) errors.programme = m.programme;
  if (fields.includes('preferred_contact') && get('preferred_contact') && !(contactMethods as readonly string[]).includes(get('preferred_contact'))) errors.preferred_contact = m.contact;
  if (!get('consent')) errors.consent = m.consent;

  for (const key of fields) {
    if (get(key).length > LIMITS[key] && !errors[key]) errors[key] = m.max(LIMITS[key]);
  }
  return errors;
}

// Returns the error text of each invalid field (empty object = valid). The honeypot ("website") and the timing
// fields are not checked here: the server drops those submissions silently.
export function validateRequest(values: FormValues, lang: Lang = 'en'): FormErrors {
  return check(
    values,
    ['name', 'company', 'email'],
    ['name', 'company', 'email', 'phone', 'programme', 'destination', 'dates', 'group_size', 'message', 'source', 'preferred_contact'],
    lang,
  );
}

export function validateContact(values: FormValues, lang: Lang = 'en'): FormErrors {
  return check(values, ['name', 'email', 'message'], ['name', 'company', 'email', 'phone', 'message'], lang);
}

export const formTypes = { proposal: validateRequest, contact: validateContact } as const;
export type FormType = keyof typeof formTypes;

// Minimum seconds between loading the form and sending it. The page waits this long before posting (so a fast
// person is never dropped); the server drops anything faster (a bot).
export const MIN_SECONDS = 3;
