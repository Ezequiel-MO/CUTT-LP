// Contact details for the home sections. One place; nothing is typed in the sections themselves.
// Everything is read from src/data/site.ts, the same configuration the footer uses (phone, email, WhatsApp link).
import { contact as site } from './site';

export const contact = {
  email: site.email,
  // wa.me link with the opening message. Empty string = no WhatsApp button anywhere (the buttons hide, no filler text).
  whatsappUrl: site.whatsappHref && !site.whatsappHref.includes('[') ? site.whatsappHref : '',
  phones: [{ label: 'Phone', number: site.phone, href: site.phoneHref }],
};
