export type Locale = 'fr' | 'en';

export const siteUrl = 'https://rstride.fr';

export const locales: Locale[] = ['fr', 'en'];

const localePrefixes: Record<Locale, string> = {
  fr: '',
  en: '/en',
};

export function localizedPath(locale: Locale, path: string): string {
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `${localePrefixes[locale]}${normalizedPath}` || '/';
}

export function absoluteUrl(locale: Locale, path: string): string {
  const localized = localizedPath(locale, path);
  return localized === '/' ? siteUrl : `${siteUrl}${localized}`;
}
