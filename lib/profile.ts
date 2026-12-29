import type { Locale } from '@/lib/site-url';

export const profile = {
  name: 'Romain Stride',
  email: 'contact@rstride.fr',
  github: 'https://github.com/rstride',
  linkedin: 'https://linkedin.com/in/romainstride',
  fr: {
    role: 'Ingénieur logiciel',
    hiring: 'Proposer un poste',
  },
  en: {
    role: 'Software Engineer',
    hiring: 'Discuss a role',
  },
};

export function profileTitle(locale: Locale) {
  return `${profile.name} — ${profile[locale].role}`;
}
