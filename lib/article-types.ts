export const articleTypes = ['GUIDE', 'RESEARCH', 'WRITEUP', 'NEWS'];

export function typeName(type: string | undefined, locale: 'fr' | 'en', plural = false) {
  switch (type) {
    case '': return locale === 'fr' ? 'Tous' : 'All';
    case 'GUIDE': return plural ? 'Guides' : 'Guide';
    case 'RESEARCH': return locale === 'fr' ? 'Recherche' : 'Research';
    case 'NEWS': return locale === 'fr' ? 'Actualités' : 'News';
    case 'WRITEUP': return plural ? 'Write-ups' : 'Write-up';
    default: return 'Article';
  }
}
