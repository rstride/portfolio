import type { Locale } from '@/lib/seo';

export const projectsContent = {
  fr: {
    kicker: 'Études de cas', title: 'Projets',
    intro: 'Je dirige le développement de PrismaSec et j’ai créé PrismaHunt en solo. J’ai aussi travaillé sur un noyau en Rust et coorganisé un défi de cybersécurité qui a réuni 60 participants.',
    caseStudy: 'Explorer l’étude de cas', product: 'Voir le projet',
    role: 'Mon rôle', period: 'Période', technologies: 'Technologies & domaines',
    back: 'Tous les projets', contents: 'Dans cette étude',
    contactTitle: 'Vous recrutez ?', contactText: 'Parlez-moi du poste et du premier problème que vous aimeriez me confier.',
    empty: 'Les prochaines réalisations seront présentées ici.',
  },
  en: {
    kicker: 'Case studies', title: 'Projects',
    intro: 'I lead engineering at PrismaSec and built PrismaHunt independently. I also added persistent storage to a Rust kernel and co-organised a security challenge for 60 people.',
    caseStudy: 'Explore the case study', product: 'View project',
    role: 'My role', period: 'Period', technologies: 'Technologies & domains',
    back: 'All projects', contents: 'In this study',
    contactTitle: 'Hiring for your team?', contactText: 'Tell me about the role and the first problem you’d want me to tackle.',
    empty: 'Future projects will be presented here.',
  },
} satisfies Record<Locale, object>;
