import type { Locale } from '@/lib/seo';

export const projectsContent = {
  fr: {
    kicker: 'Logiciel et cybersécurité', title: 'Projets',
    intro: 'Outils de sécurité, programmation système et conférences.',
    layout: 'Affichage des projets', gallery: 'Galerie', list: 'Liste',
    product: 'Voir le projet', demo: 'Lancer la démo',
    role: 'Rôle', period: 'Période', technologies: 'Technologies & domaines',
    back: 'Tous les projets', contents: 'Sommaire',
    contactTitle: 'Vous recrutez ?', contactText: 'Quelques mots sur votre équipe et le poste à pourvoir suffisent pour commencer.',
    empty: 'Les prochaines réalisations seront présentées ici.',
  },
  en: {
    kicker: 'Software and cybersecurity', title: 'Projects',
    intro: 'Security tools, systems programming and community events.',
    layout: 'Project layout', gallery: 'Gallery', list: 'List',
    product: 'View project', demo: 'Run demo',
    role: 'Role', period: 'Period', technologies: 'Technologies & domains',
    back: 'All projects', contents: 'On this page',
    contactTitle: 'Hiring for your team?', contactText: 'A few words about the team and the role are enough to start a conversation.',
    empty: 'Future projects will be presented here.',
  },
} satisfies Record<Locale, object>;
