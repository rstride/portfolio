export type ContactPayload = {
  name: string;
  email: string;
  service: string;
  message: string;
  company?: string;
  phone?: string;
  referrer?: string;
  source?: ContactSource;
};

export type ContactLocale = "fr" | "en";
export type ContactFieldErrors = Partial<Record<"name" | "email" | "service" | "message", string>>;
export type ContactServiceSlug =
  | "advisory"
  | "recruitment"
  | "web-application-pentest"
  | "api-security-assessment"
  | "cloud-devsecops"
  | "internal-infrastructure"
  | "security-awareness"
  | "technical-operator-track"
  | "ctf-simulation-cell";

export const contactSources = [
  "nav_cta",
  "home_hero",
  "home_project",
  "home_final_cta",
  "services_hero",
  "services_offer",
  "services_training",
  "services_closing",
  "projects_index",
  "project_prismasec",
  "blog_article",
] as const;

export type ContactSource = (typeof contactSources)[number];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const contactServiceSlugMap = {
  "recruitment": {
    fr: "Opportunité professionnelle",
    en: "Career opportunity",
  },
  "web-application-pentest": {
    fr: "Pentest applicatif",
    en: "Web Application Pentest",
  },
  "api-security-assessment": {
    fr: "Audit de sécurité API",
    en: "API Security Assessment",
  },
  "cloud-devsecops": {
    fr: "Audit Cloud & DevSecOps",
    en: "Cloud & DevSecOps Assessment",
  },
  "internal-infrastructure": {
    fr: "Audit d'infrastructure interne",
    en: "Internal Infrastructure Audit",
  },
  "security-awareness": {
    fr: "Sensibilisation à la cybersécurité",
    en: "Cybersecurity awareness",
  },
  "technical-operator-track": {
    fr: "Formation des équipes techniques",
    en: "Training for technical teams",
  },
  "ctf-simulation-cell": {
    fr: "Challenges et simulations de sécurité",
    en: "Security challenges & simulations",
  },
  advisory: { fr: "Conseil / Architecture", en: "Advisory / Architecture" },
} satisfies Record<ContactServiceSlug, Record<ContactLocale, string>>;

const serviceSlugs = Object.keys(contactServiceSlugMap) as ContactServiceSlug[];
export const contactServiceOptions = {
  fr: serviceSlugs.map(slug => contactServiceSlugMap[slug].fr),
  en: serviceSlugs.map(slug => contactServiceSlugMap[slug].en),
};

export function serviceSlugFor(label: string, locale: ContactLocale) {
  return serviceSlugs.find(slug => contactServiceSlugMap[slug][locale] === label);
}

const validationMessages = {
  fr: {
    name: "Indiquez votre nom ou celui de votre équipe.",
    email: "Indiquez une adresse e-mail valide pour recevoir la réponse.",
    service: "Sélectionnez le type de demande.",
    message: "Ajoutez au moins 10 caractères pour cadrer la demande.",
  },
  en: {
    name: "Enter your name or team name.",
    email: "Enter a valid email address so I can reply.",
    service: "Select the request type.",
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

export function getContactServiceOption(
  slug: unknown,
  locale: ContactLocale = "fr",
) {
  const normalizedSlug = trimValue(slug);

  if (Object.hasOwn(contactServiceSlugMap, normalizedSlug)) {
    return contactServiceSlugMap[normalizedSlug as ContactServiceSlug][locale];
  }

  return null;
}

export function normalizeContactPayload(input: unknown): ContactPayload {
  const payload = isContactInput(input) ? input : {};

  return {
    name: trimValue(payload.name),
    email: trimValue(payload.email).toLowerCase(),
    service: trimValue(payload.service),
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

  if (!payload.service) {
    errors.service = messages.service;
  }

  if (payload.message.length < 10) {
    errors.message = messages.message;
  }

  return errors;
}

export function hasContactFieldErrors(errors: ContactFieldErrors) {
  return Object.keys(errors).length > 0;
}
