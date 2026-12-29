export type ContactPayload = {
  name: string;
  email: string;
  topic?: "recruitment";
  message: string;
  company?: string;
  phone?: string;
  referrer?: string;
  source?: ContactSource;
};

export type ContactLocale = "fr" | "en";
export type ContactFieldErrors = Partial<Record<"name" | "email" | "message", string>>;
export const contactSources = [
  "nav_cta",
  "home_hero",
  "home_project",
  "home_final_cta",
  "project",
  "projects_index",
  "project_prismasec",
  "blog_article",
] as const;

export type ContactSource = (typeof contactSources)[number];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Previously shared hiring links used the old contact selector.
export function contactTopic(params: Pick<URLSearchParams, "get">) {
  const value = params.get("topic") ?? params.get("service");
  return value === "recruitment" ? "recruitment" : undefined;
}

const validationMessages = {
  fr: {
    name: "Indiquez votre nom ou celui de votre équipe.",
    email: "Indiquez une adresse e-mail valide pour recevoir la réponse.",
    message: "Ajoutez au moins 10 caractères pour cadrer la demande.",
  },
  en: {
    name: "Enter your name or team name.",
    email: "Enter a valid email address so I can reply.",
    message: "Add at least 10 characters to frame the request.",
  },
} satisfies Record<ContactLocale, Required<ContactFieldErrors>>;

function isContactInput(input: unknown): input is Partial<ContactPayload> {
  return typeof input === "object" && input !== null;
}

function trimValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeContactSource(value: unknown): ContactSource | undefined {
  const normalized = trimValue(value);
  return contactSources.find((source) => source === normalized);
}

export function normalizeContactPayload(input: unknown): ContactPayload {
  const payload = isContactInput(input) ? input : {};

  return {
    name: trimValue(payload.name),
    email: trimValue(payload.email).toLowerCase(),
    topic: payload.topic === "recruitment" ? "recruitment" : undefined,
    message: trimValue(payload.message),
    company: trimValue(payload.company),
    phone: trimValue(payload.phone),
    referrer: trimValue(payload.referrer),
    source: normalizeContactSource(payload.source),
  };
}

export function getContactFieldErrors(
  input: unknown,
  locale: ContactLocale = "fr",
): ContactFieldErrors {
  const payload = normalizeContactPayload(input);
  const messages = validationMessages[locale];
  const errors: ContactFieldErrors = {};

  if (payload.name.length < 2) {
    errors.name = messages.name;
  }

  if (!EMAIL_RE.test(payload.email)) {
    errors.email = messages.email;
  }

  if (payload.message.length < 10) {
    errors.message = messages.message;
  }

  return errors;
}

export function hasContactFieldErrors(errors: ContactFieldErrors) {
  return Object.keys(errors).length > 0;
}
