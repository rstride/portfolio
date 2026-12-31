import type { Locale } from '@/lib/seo';

export const projectsContent = {
  fr: {
    kicker: 'Logiciel et cybersécurité', title: 'Projets',
    intro: 'Des outils de sécurité, un noyau x86 en Rust et deux journées de conférences et de défis à 42 Perpignan.',
    details: 'Voir les détails', product: 'Voir le projet',
    role: 'Rôle', period: 'Période', technologies: 'Technologies & domaines',
    back: 'Tous les projets', contents: 'Sommaire',
    contactTitle: 'Vous recrutez ?', contactText: 'Quelques mots sur votre équipe et le poste à pourvoir suffisent pour commencer.',
    empty: 'Les prochaines réalisations seront présentées ici.',
  },
  en: {
    kicker: 'Software and cybersecurity', title: 'Projects',
    intro: 'Security software, an x86 kernel in Rust and two days of talks and challenges at 42 Perpignan.',
    details: 'View details', product: 'View project',
    role: 'Role', period: 'Period', technologies: 'Technologies & domains',
    back: 'All projects', contents: 'On this page',
    contactTitle: 'Hiring for your team?', contactText: 'A few words about the team and the role are enough to start a conversation.',
    empty: 'Future projects will be presented here.',
  },
} satisfies Record<Locale, object>;
