import Link from 'next/link';
import { profile } from '@/lib/profile';
import { localizedPath, type Locale } from '@/lib/site-url';

export function Footer({ locale }: { locale: Locale }) {
  const fr = locale === 'fr';
  return (
    <footer className="site-footer">
      <div className="chrome-frame">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <div>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://prismasec.fr" target="_blank" rel="noopener noreferrer">PrismaSec</a>
          <a href={localizedPath(locale, '/feed.xml')}>RSS</a>
          <Link href={localizedPath(locale, '/contact')}>Contact</Link>
          <Link href={localizedPath(locale, '/privacy')}>{fr ? 'Confidentialité' : 'Privacy'}</Link>
        </div>
      </div>
    </footer>
  );
}
