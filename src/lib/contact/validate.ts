export type ContactInput = { name: string; email: string; company?: string; projectType: string; budget?: string; message: string; website?: string };
export type Errors = Partial<Record<keyof ContactInput, string>>;
export function validateContact(v: ContactInput): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (!v.projectType) e.projectType = 'Choose a project type.';
  if (v.message.trim().length < 20) e.message = 'Describe the project in at least 20 characters.';
  if (v.message.length > 4000) e.message = 'Keep the description under 4,000 characters.';
  return e;
}
