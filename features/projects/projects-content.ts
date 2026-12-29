import type { Locale } from '@/lib/seo';

export const projectsContent = {
  fr: {
    kicker: 'Études de cas', title: 'Projets',
    intro: 'De la gestion des failles à la programmation système, voici ce que j’ai construit et comment je l’ai testé.',
    caseStudy: 'Explorer l’étude de cas', product: 'Voir le projet',
    role: 'Mon rôle', period: 'Période', technologies: 'Technologies & domaines',
    back: 'Tous les projets', contents: 'Dans cette étude',
    contactTitle: 'Vous recrutez ?', contactText: 'Parlons de votre équipe et des problèmes techniques à résoudre.',
    empty: 'Les prochaines réalisations seront présentées ici.',
  },
  en: {
    kicker: 'Case studies', title: 'Projects',
    intro: 'From tracking security fixes to writing an x86 kernel, here’s what I built and how I tested it.',
    caseStudy: 'Explore the case study', product: 'View project',
    role: 'My role', period: 'Period', technologies: 'Technologies & domains',
    back: 'All projects', contents: 'In this study',
    contactTitle: 'Hiring for your team?', contactText: 'Let’s talk about your team and the engineering problems you’re working on.',
    empty: 'Future projects will be presented here.',
  },
} satisfies Record<Locale, object>;
