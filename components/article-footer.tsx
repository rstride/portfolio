import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/lib/profile';
import { localizedPath, type Locale } from '@/lib/site-url';

export function ArticleFooter({ locale }: { locale: Locale }) {
  const t = profile[locale];
  const fr = locale === 'fr';

  return (
    <footer className="mt-16 border-t border-outline-variant pt-8">
      <h2 className="font-headline text-2xl font-bold tracking-tight">{profile.name}</h2>
      <p className="mt-2 text-on-surface-variant">
        {t.role} · {fr ? 'Fondateur de PrismaSec' : 'Founder of PrismaSec'}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link className="cta-primary" href={localizedPath(locale, '/contact?topic=recruitment&source=blog_article')}>
          {t.hiring}<ArrowUpRight size={17} aria-hidden />
        </Link>
        <Link className="cta-text" href={localizedPath(locale, '/projects')}>
          {fr ? 'Tous les projets' : 'All projects'}
        </Link>
      </div>
    </footer>
  );
}
