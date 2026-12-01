// Official contact channels, set by the owner at build time (public values, inlined into the HTML).
//   NEXT_PUBLIC_CONTACT_EMAIL  e.g. hello@<official domain>   — verified official mailbox
//   NEXT_PUBLIC_CONTACT_PHONE  e.g. +84 ...                    — verified official hotline (optional)
// Unset = no channel is published: the contact page says so instead of inventing an address.
// The website never collects or stores messages itself: "Write an email" opens the visitor's own mail app.

const EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i;
const PHONE = /^\+?[0-9 ().-]{6,20}$/;

function read(raw: string | undefined, pattern: RegExp, name: string): string | null {
  const value = raw?.trim();
  if (!value) return null;
  if (!pattern.test(value)) throw new Error(`${name} is not a valid value: ${value}`);
  return value;
}

export const contactEmail = read(process.env.NEXT_PUBLIC_CONTACT_EMAIL, EMAIL, "NEXT_PUBLIC_CONTACT_EMAIL");
export const contactPhone = read(process.env.NEXT_PUBLIC_CONTACT_PHONE, PHONE, "NEXT_PUBLIC_CONTACT_PHONE");

export function mailto(subject: string): string | null {
  return contactEmail ? `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}` : null;
}
