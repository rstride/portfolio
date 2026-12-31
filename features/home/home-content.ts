import type { Locale } from '@/lib/site-url';

export const homeContent = {
  fr: {
    status: 'À l’écoute d’opportunités',
    portraitAlt: 'Portrait de Romain Stride',
    intro: 'J’ai fondé ',
    product: ' et j’en dirige le développement. Je conçois ses API et son moteur en Rust pour aider les équipes de sécurité à décider quelles failles corriger en priorité.',
    viewProjects: 'Voir mes projets',
    projects: 'Projets sélectionnés',
    allProjects: 'Tous les projets',
    projectLabels: { prismasec: 'Sécurité applicative', prismahunt: 'Pentest · Bug bounty', kfs: 'Système · x86' },
    readBlog: 'Lire le blog',
    allArticles: 'Tous les articles',
  },
  en: {
    status: 'Open to work',
    portraitAlt: 'Portrait of Romain Stride',
    intro: 'I’m the founder and lead engineer at ',
    product: '. I build the APIs and Rust engine that help security teams decide what to fix first.',
    viewProjects: 'View projects',
    projects: 'Selected projects',
    allProjects: 'All projects',
    projectLabels: { prismasec: 'Application security', prismahunt: 'Pentest · Bug bounty', kfs: 'Systems · x86' },
    readBlog: 'Read the blog',
    allArticles: 'All articles',
  },
} satisfies Record<Locale, object>;
