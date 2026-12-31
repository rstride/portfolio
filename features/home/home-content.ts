import type { Locale } from '@/lib/site-url';

export const homeContent = {
  fr: {
    status: 'À l’écoute d’opportunités',
    portraitAlt: 'Portrait de Romain Stride',
    prismaSecIntro: 'aide les équipes de sécurité à choisir les failles à corriger en priorité.',
    prismaHuntIntro: 'réunit les outils de pentest et de bug bounty dans un même espace de travail.',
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
    prismaSecIntro: 'helps security teams decide which vulnerabilities to fix first.',
    prismaHuntIntro: 'brings pentesting and bug bounty tools into one workspace.',
    viewProjects: 'View projects',
    projects: 'Selected projects',
    allProjects: 'All projects',
    projectLabels: { prismasec: 'Application security', prismahunt: 'Pentest · Bug bounty', kfs: 'Systems · x86' },
    readBlog: 'Read the blog',
    allArticles: 'All articles',
  },
} satisfies Record<Locale, object>;
