import type { Locale } from '@/lib/site-url';

export const homeContent = {
  fr: {
    status: 'À l’écoute d’opportunités',
    portraitAlt: 'Portrait de Romain Stride',
    intro: 'Je développe des services backend et des outils de sécurité en Rust, Go et TypeScript.',
    viewProjects: 'Voir les projets',
    projects: 'Projets sélectionnés',
    allProjects: 'Tous les projets',
    projectLabels: { prismasec: 'Sécurité applicative', prismahunt: 'Pentest · Bug bounty', kfs: 'Système · x86' },
    readBlog: 'Lire le blog',
    allArticles: 'Tous les articles',
  },
  en: {
    status: 'Open to work',
    portraitAlt: 'Portrait of Romain Stride',
    intro: 'I build backend services and security tools in Rust, Go and TypeScript.',
    viewProjects: 'View projects',
    projects: 'Selected projects',
    allProjects: 'All projects',
    projectLabels: { prismasec: 'Application security', prismahunt: 'Pentest · Bug bounty', kfs: 'Systems · x86' },
    readBlog: 'Read the blog',
    allArticles: 'All articles',
  },
} satisfies Record<Locale, object>;
