import { Suspense } from 'react';
import { ContactForm } from './contact-form';
import type { ContactLocale } from './schema';

export function ContactPage({ locale }: { locale: ContactLocale }) {
  const fr = locale === 'fr';
  return (
    <div className="page-frame contact-layout">
      <header>
        <span className="home-kicker">{fr ? 'Recrutement & missions' : 'Careers & freelance work'}</span>
        <h1>{fr ? 'Prenons ' : 'Let’s get in '}<span className="text-primary">{fr ? 'contact.' : 'touch.'}</span></h1>
        <p>{fr ? 'Poste, audit ou formation ? Indiquez votre objectif et vos délais.' : 'A role, an audit or a workshop? Tell me your goal and timeline.'}</p>
        <a className="text-secondary underline underline-offset-4" href="mailto:contact@rstride.fr">contact@rstride.fr</a>
      </header>
      <Suspense fallback={null}><ContactForm locale={locale} /></Suspense>
      <details>
        <summary>{fr ? 'Que préciser dans votre message ?' : 'What should I include?'}</summary>
        <p>{fr ? 'Présentez votre équipe, le poste ou la mission, les contraintes techniques et les modalités de travail souhaitées.' : 'Describe your team, the role or engagement, technical constraints and preferred working arrangements.'}</p>
      </details>
    </div>
  );
}
