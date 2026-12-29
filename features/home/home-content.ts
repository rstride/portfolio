import type { Locale } from '@/lib/site-url';

export const homeContent = {
  fr: {
    status: 'À l’écoute d’opportunités',
    portraitAlt: 'Portrait de Romain Stride',
    intro: 'J’ai lancé ',
    product: ' pour aider les équipes à suivre les failles jusqu’à leur correction. À l’École 42, j’ai écrit un ',
    kernel: 'noyau x86 en Rust',
    viewProjects: 'Voir mes projets',
    projects: 'Projets sélectionnés',
    allProjects: 'Tous les projets',
    projectLabels: { prismasec: 'Sécurité applicative', kfs: 'Système · x86' },
    readBlog: 'Lire le blog',
    allArticles: 'Tous les articles',
  },
  en: {
    status: 'Open to work',
    portraitAlt: 'Portrait of Romain Stride',
    intro: 'I launched ',
    product: ' to help teams track security issues through to resolution. At École 42, I wrote an ',
    kernel: 'x86 kernel in Rust',
    viewProjects: 'View projects',
    projects: 'Selected projects',
    allProjects: 'All projects',
    projectLabels: { prismasec: 'Application security', kfs: 'Systems · x86' },
    readBlog: 'Read the blog',
    allArticles: 'All articles',
  },
} satisfies Record<Locale, object>;
