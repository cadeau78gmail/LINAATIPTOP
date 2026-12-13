import type { ContactDetails } from "./whatsapp";

export const CONTACT_LIMITS = {
  firstName: 80,
  lastName: 80,
  email: 200,
  subject: 200,
  country: 100,
  message: 5000,
} as const;

export type ContactErrors = Partial<Record<keyof ContactDetails, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the browser form and the API route so both apply the same rules. */
export function validateContact(input: Partial<Record<keyof ContactDetails, unknown>>): {
  data: ContactDetails;
  errors: ContactErrors;
} {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const data: ContactDetails = {
    firstName: str(input.firstName),
    lastName: str(input.lastName),
    email: str(input.email),
    subject: str(input.subject),
    country: str(input.country),
    message: str(input.message),
  };
  const errors: ContactErrors = {};
  if (!data.firstName) errors.firstName = "Please enter your first name.";
  if (!data.lastName) errors.lastName = "Please enter your last name.";
  if (!data.email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!data.subject) errors.subject = "Please enter a subject.";
  if (!data.country) errors.country = "Please enter your country.";
  if (!data.message) errors.message = "Please write your message.";

  for (const key of Object.keys(CONTACT_LIMITS) as (keyof ContactDetails)[]) {
    if (!errors[key] && data[key].length > CONTACT_LIMITS[key]) {
      errors[key] = `Please keep this under ${CONTACT_LIMITS[key]} characters.`;
    }
  }
  return { data, errors };
}
