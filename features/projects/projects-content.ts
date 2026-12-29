import type { Locale } from '@/lib/seo';

export const projectsContent = {
  fr: {
    kicker: 'Études de cas', title: 'Projets',
    intro: 'Mes choix d’architecture pour PrismaSec, le stockage sur disque dans KFS et les coulisses d’un défi de cybersécurité qui a réuni 60 participants.',
    caseStudy: 'Explorer l’étude de cas', product: 'Voir le projet',
    role: 'Mon rôle', period: 'Période', technologies: 'Technologies & domaines',
    back: 'Tous les projets', contents: 'Dans cette étude',
    contactTitle: 'Vous recrutez ?', contactText: 'Parlez-moi du poste et du premier problème que vous aimeriez me confier.',
    empty: 'Les prochaines réalisations seront présentées ici.',
  },
  en: {
    kicker: 'Case studies', title: 'Projects',
    intro: 'How I designed the architecture of PrismaSec, added persistent storage to KFS and co-organised a security challenge for 60 people.',
    caseStudy: 'Explore the case study', product: 'View project',
    role: 'My role', period: 'Period', technologies: 'Technologies & domains',
    back: 'All projects', contents: 'In this study',
    contactTitle: 'Hiring for your team?', contactText: 'Tell me about the role and the first problem you’d want me to tackle.',
    empty: 'Future projects will be presented here.',
  },
} satisfies Record<Locale, object>;
