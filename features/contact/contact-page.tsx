import { Suspense } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '@/lib/profile';
import { ContactForm } from './contact-form';
import type { ContactLocale } from './schema';

export function ContactPage({ locale }: { locale: ContactLocale }) {
  const fr = locale === 'fr';

  return (
    <div className="page-frame contact-layout">
      <header>
        <h1>Contact<span className="text-primary">.</span></h1>
        <p>
          {fr
            ? 'Un poste en développement ou en cybersécurité, une question sur un projet ou un article ? Écrivez-moi.'
            : 'Have a software or cybersecurity role in mind, or a question about a project or post? Get in touch.'}
        </p>
        <div className="flex flex-wrap gap-x-6">
          <a className="cta-text" href={'mailto:' + profile.email}>
            <Mail size={17} aria-hidden />{profile.email}
          </a>
          <a className="cta-text" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn<ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
      </header>
      <Suspense fallback={null}><ContactForm locale={locale} /></Suspense>
    </div>
  );
}
