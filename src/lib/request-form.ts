// Rules of the "Request a proposal" form, in one place. The page runs them in the browser; the same function must run
// on the server that receives the form (any endpoint that is not a ready-made service with its own required-field rules),
// so a visitor who bypasses the page cannot send bad data. Plain TypeScript, no dependencies.

export const enquiryTypes = ['Request a proposal', 'General enquiry'] as const;
export const programmes = ['Incentive travel', 'Meetings & congresses', 'Team building', 'Special events', 'Not sure yet'] as const;
export const contactMethods = ['Email', 'Phone', 'WhatsApp'] as const;

export type RequestValues = Record<string, string | undefined>;
export type RequestErrors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s().-]{5,24}$/;

const LIMITS: Record<string, number> = {
  name: 120,
  company: 160,
  email: 200,
  phone: 30,
  destination: 200,
  dates: 200,
  group_size: 100,
  message: 5000,
  source: 200,
};

// Returns the error text of each invalid field (empty object = valid). A filled honeypot ("website") is reported
// under the key "website": drop that submission silently, do not tell the sender why.
export function validateRequest(values: RequestValues): RequestErrors {
  const errors: RequestErrors = {};
  const get = (key: string) => (values[key] ?? '').trim();

  if (get('website')) errors.website = 'spam';

  if (!(enquiryTypes as readonly string[]).includes(get('enquiry_type'))) errors.enquiry_type = 'Choose the type of enquiry.';
  if (!get('name')) errors.name = 'Enter your name.';
  if (!get('company')) errors.company = 'Enter your company.';
  if (!get('email')) errors.email = 'Enter your email address.';
  else if (!EMAIL.test(get('email'))) errors.email = 'Enter a valid email address, for example name@company.com.';
  if (get('phone') && !PHONE.test(get('phone'))) errors.phone = 'Enter a valid phone number, with the country code if it is not a Spanish number.';
  if (get('programme') && !(programmes as readonly string[]).includes(get('programme'))) errors.programme = 'Choose one of the programmes in the list.';
  if (get('preferred_contact') && !(contactMethods as readonly string[]).includes(get('preferred_contact'))) errors.preferred_contact = 'Choose Email, Phone or WhatsApp.';
  if (!get('consent')) errors.consent = 'Please accept the Privacy policy to send your request.';

  for (const [key, max] of Object.entries(LIMITS)) {
    if (get(key).length > max && !errors[key]) errors[key] = `Please keep this to ${max} characters or fewer.`;
  }
  return errors;
}
