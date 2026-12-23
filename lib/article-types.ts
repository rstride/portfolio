export const articleTypes = ['GUIDE', 'RESEARCH', 'WRITEUP'];

export function typeName(type: string | undefined, locale: 'fr' | 'en', plural = false) {
  switch (type) {
    case '': return locale === 'fr' ? 'Tous' : 'All';
    case 'GUIDE': return plural ? 'Guides' : 'Guide';
    case 'RESEARCH': return locale === 'fr' ? 'Recherche' : 'Research';
    case 'WRITEUP': return plural ? 'Write-ups' : 'Write-up';
    default: return 'Article';
  }
}
