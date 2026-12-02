// Early-beta account request form ("Đăng ký miễn phí").
// The site is static, so requests go to Formspree: NEXT_PUBLIC_BETA_FORM_URL is the form's public
// endpoint (https://formspree.io/f/<id>). It is not a secret. Unset = the form is shown but cannot be
// sent, and says so — it never pretends a request was received.

const FORMSPREE = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/;

export function parseBetaFormUrl(raw: string | undefined): string | null {
  const v = raw?.trim();
  if (!v) return null;
  if (!FORMSPREE.test(v)) throw new Error("NEXT_PUBLIC_BETA_FORM_URL must look like https://formspree.io/f/<form id>");
  return v;
}

export const BETA_FORM_URL = parseBetaFormUrl(process.env.NEXT_PUBLIC_BETA_FORM_URL);

export const BETA_ROLES = ["teacher", "tutor", "lecturer", "school", "center", "business", "other"] as const;
export type BetaRole = (typeof BETA_ROLES)[number];
